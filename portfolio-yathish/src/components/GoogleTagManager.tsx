"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, Suspense } from "react";
import { GTM_ID, trackCTAClick, trackGTMPageView } from "@/lib/gtm";

function GTMPageviewListener() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname) {
      const url =
        pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : "");
      trackGTMPageView(url);
    }
  }, [pathname, searchParams]);

  return null;
}

function GTMClickTracker() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest?.(
        'a, button, [role="button"], [data-cta], input[type="submit"], input[type="button"]'
      );

      if (!target) return;
      if (target.closest('[data-cta-manual="true"]')) return;

      // Extract CTA Text
      const explicitCta =
        target.getAttribute("data-cta") || target.getAttribute("data-cta-text");
      const ariaLabel = target.getAttribute("aria-label");
      const title = target.getAttribute("title");
      const rawText = (target as HTMLElement).innerText || "";
      const cleanText = rawText.trim().replace(/\s+/g, " ").slice(0, 100);

      const ctaText =
        explicitCta ||
        ariaLabel ||
        title ||
        cleanText ||
        target.tagName.toLowerCase();

      // Extract CTA Destination URL if anchor
      const ctaUrl = target.getAttribute("href") || undefined;

      // Extract CTA Type
      let ctaType = target.getAttribute("data-cta-type") || "";
      if (!ctaType) {
        const tagName = target.tagName.toLowerCase();
        if (tagName === "a" && ctaUrl) {
          if (ctaUrl.startsWith("mailto:")) {
            ctaType = "mailto";
          } else if (ctaUrl.startsWith("tel:")) {
            ctaType = "tel";
          } else if (
            ctaUrl.endsWith(".pdf") ||
            target.hasAttribute("download") ||
            ctaUrl.includes("/api/resume")
          ) {
            ctaType = "download";
          } else if (
            /^https?:\/\//i.test(ctaUrl) &&
            typeof window !== "undefined" &&
            !ctaUrl.includes(window.location.host)
          ) {
            ctaType = "external_link";
          } else if (ctaUrl.startsWith("#") || ctaUrl.startsWith("/#")) {
            ctaType = "anchor_link";
          } else {
            ctaType = "internal_link";
          }
        } else if (tagName === "button" || target.getAttribute("role") === "button") {
          const typeAttr = target.getAttribute("type");
          if (typeAttr === "submit") {
            ctaType = "submit";
          } else if (
            ariaLabel?.toLowerCase().includes("theme") ||
            ariaLabel?.toLowerCase().includes("mode") ||
            title?.toLowerCase().includes("mode")
          ) {
            ctaType = "theme_toggle";
          } else if (
            ariaLabel?.toLowerCase().includes("video") ||
            ariaLabel?.toLowerCase().includes("mute") ||
            ariaLabel?.toLowerCase().includes("replay")
          ) {
            ctaType = "video_control";
          } else if (
            ariaLabel?.toLowerCase().includes("menu") ||
            ariaLabel?.toLowerCase().includes("navigation")
          ) {
            ctaType = "menu_toggle";
          } else {
            ctaType = "button";
          }
        } else {
          ctaType = "interactive_element";
        }
      }

      // Extract Location / Containing Section Context
      let ctaLocation = target.getAttribute("data-cta-location") || "";
      if (!ctaLocation) {
        const closestSection = target.closest("section");
        if (closestSection?.id) {
          ctaLocation = closestSection.id;
        } else if (target.closest("header")) {
          ctaLocation = "navbar";
        } else if (target.closest("footer")) {
          ctaLocation = "footer";
        } else if (target.closest('[role="dialog"]')) {
          ctaLocation = "modal";
        } else {
          ctaLocation = "page";
        }
      }

      const ctaId = target.id || target.getAttribute("data-cta-id") || undefined;

      // 1. Push structured CTA click event to GTM dataLayer
      trackCTAClick({
        ctaText,
        ctaType,
        ctaLocation,
        ctaUrl,
        ctaId,
      });

      // 2. Also push standard click_event for generic GTM click triggers
      if (typeof window !== "undefined") {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "click_event",
          click_text: ctaText,
          click_type: ctaType,
          click_location: ctaLocation,
          click_url: ctaUrl,
          click_id: ctaId,
        });
      }
    };

    // Attach in capture phase to reliably track all clicks across the app
    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, []);

  return null;
}

export function GoogleTagManager() {
  if (!GTM_ID) return null;

  return (
    <>
      {/* Google Tag Manager Script */}
      <Script
        id="google-tag-manager"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`,
        }}
      />
      {/* SPA Route Navigation Tracker for GTM */}
      <Suspense fallback={null}>
        <GTMPageviewListener />
      </Suspense>
      {/* Global Click & CTA Interceptor for GTM */}
      <GTMClickTracker />
    </>
  );
}
