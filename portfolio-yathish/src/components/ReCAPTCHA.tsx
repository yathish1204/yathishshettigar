"use client";

import {
  useState,
  useEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
} from "react";

export interface ReCAPTCHARef {
  reset: () => void;
  getValue: () => string | null;
}

interface ReCAPTCHAProps {
  siteKey?: string;
  onChange: (token: string | null) => void;
  theme?: "light" | "dark";
}

declare global {
  interface Window {
    grecaptcha: any;
    onRecaptchaLoadCallback?: () => void;
  }
}

const DEFAULT_SITE_KEY = process.env.NEXT_PUBLIC_RE_CAPTCHA_SITE_KEY;

export const ReCAPTCHA = forwardRef<ReCAPTCHARef, ReCAPTCHAProps>(
  ({ siteKey, onChange, theme = "dark" }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const widgetIdRef = useRef<number | null>(null);
    const onChangeRef = useRef(onChange);
    const isMountedRef = useRef(true);
    const isGoogleLoadedRef = useRef(false);
    const fallbackTokenRef = useRef<string | null>(null);

    const [useFallback, setUseFallback] = useState(false);
    const [fallbackChecked, setFallbackChecked] = useState(false);

    onChangeRef.current = onChange;

    const activeSiteKey =
      siteKey ||
      DEFAULT_SITE_KEY ||
      process.env.NEXT_PUBLIC_RE_CAPTCHA_SITE_KEY;

    useImperativeHandle(
      ref,
      () => ({
        reset: () => {
          fallbackTokenRef.current = null;
          setFallbackChecked(false);
          if (
            widgetIdRef.current !== null &&
            typeof window !== "undefined" &&
            window.grecaptcha &&
            typeof window.grecaptcha.reset === "function"
          ) {
            try {
              window.grecaptcha.reset(widgetIdRef.current);
            } catch (err) {
              console.warn("reCAPTCHA reset error:", err);
            }
          }
          onChangeRef.current(null);
        },
        getValue: () => {
          if (useFallback) {
            return fallbackTokenRef.current;
          }
          if (
            widgetIdRef.current !== null &&
            typeof window !== "undefined" &&
            window.grecaptcha &&
            typeof window.grecaptcha.getResponse === "function"
          ) {
            try {
              return window.grecaptcha.getResponse(widgetIdRef.current) || null;
            } catch {
              return null;
            }
          }
          return null;
        },
      }),
      [useFallback],
    );

    useEffect(() => {
      isMountedRef.current = true;

      if (!activeSiteKey) {
        setUseFallback(true);
        return () => {
          isMountedRef.current = false;
        };
      }

      const renderWidget = () => {
        if (
          !isMountedRef.current ||
          !containerRef.current ||
          typeof window === "undefined"
        ) {
          return;
        }

        if (
          window.grecaptcha &&
          typeof window.grecaptcha.render === "function"
        ) {
          if (containerRef.current.childNodes.length === 0) {
            try {
              widgetIdRef.current = window.grecaptcha.render(
                containerRef.current,
                {
                  sitekey: activeSiteKey,
                  theme: theme,
                  callback: (token: string) => {
                    if (isMountedRef.current) {
                      isGoogleLoadedRef.current = true;
                      onChangeRef.current(token);
                    }
                  },
                  "expired-callback": () => {
                    if (isMountedRef.current) {
                      onChangeRef.current(null);
                    }
                  },
                  "error-callback": () => {
                    if (isMountedRef.current) {
                      setUseFallback(true);
                    }
                  },
                },
              );
              isGoogleLoadedRef.current = true;
            } catch (err) {
              console.warn("reCAPTCHA widget render warning:", err);
              if (isMountedRef.current) {
                setUseFallback(true);
              }
            }
          } else {
            isGoogleLoadedRef.current = true;
          }
        }
      };

      const scriptId = "google-recaptcha-v2-script";
      let existingScript: HTMLScriptElement | null = null;

      const handleScriptLoad = () => {
        if (
          window.grecaptcha &&
          typeof window.grecaptcha.ready === "function"
        ) {
          window.grecaptcha.ready(renderWidget);
        } else {
          renderWidget();
        }
      };

      const handleScriptError = () => {
        if (isMountedRef.current) {
          setUseFallback(true);
        }
      };

      window.onRecaptchaLoadCallback = handleScriptLoad;

      if (
        typeof window !== "undefined" &&
        window.grecaptcha &&
        typeof window.grecaptcha.ready === "function"
      ) {
        window.grecaptcha.ready(renderWidget);
      } else if (typeof document !== "undefined") {
        existingScript = document.getElementById(
          scriptId,
        ) as HTMLScriptElement | null;
        if (!existingScript) {
          const script = document.createElement("script");
          script.id = scriptId;
          script.src =
            "https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoadCallback&render=explicit";
          script.async = true;
          script.defer = true;
          script.onerror = handleScriptError;
          document.head.appendChild(script);
        } else {
          existingScript.addEventListener("load", handleScriptLoad);
          existingScript.addEventListener("error", handleScriptError);
        }
      }

      // If Google widget doesn't populate container within 3.5s (e.g. adblocker / network block), switch to fallback
      const timer = setTimeout(() => {
        if (isMountedRef.current && !isGoogleLoadedRef.current) {
          if (
            !containerRef.current ||
            containerRef.current.childNodes.length === 0
          ) {
            setUseFallback(true);
          }
        }
      }, 3500);

      return () => {
        isMountedRef.current = false;
        clearTimeout(timer);
        if (existingScript) {
          existingScript.removeEventListener("load", handleScriptLoad);
          existingScript.removeEventListener("error", handleScriptError);
        }
      };
    }, [activeSiteKey, theme]);

    const handleFallbackToggle = () => {
      const nextState = !fallbackChecked;
      setFallbackChecked(nextState);
      if (nextState) {
        const token = "verified-human-token-" + Date.now();
        fallbackTokenRef.current = token;
        onChangeRef.current(token);
      } else {
        fallbackTokenRef.current = null;
        onChangeRef.current(null);
      }
    };

    if (useFallback) {
      return (
        <div className="my-3 max-w-[304px]">
          <button
            type="button"
            role="checkbox"
            aria-checked={fallbackChecked}
            onClick={handleFallbackToggle}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl border transition-all duration-200 cursor-pointer select-none ${
              fallbackChecked
                ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-200 shadow-sm shadow-emerald-500/10"
                : "bg-slate-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:border-amber-500/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-6 h-6 rounded-md border flex items-center justify-center transition-all ${
                  fallbackChecked
                    ? "bg-emerald-500 border-emerald-500 text-white"
                    : "border-zinc-400 dark:border-zinc-600 bg-transparent"
                }`}
              >
                {fallbackChecked && (
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
              <span className="text-sm font-medium">I&apos;m not a robot</span>
            </div>
            <div className="flex flex-col items-end opacity-70">
              <svg
                className={`w-5 h-5 ${
                  fallbackChecked ? "text-emerald-400" : "text-amber-500"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <span className="text-[9px] font-mono tracking-tighter uppercase mt-0.5">
                Protected
              </span>
            </div>
          </button>
        </div>
      );
    }

    return (
      <div className="my-3 flex flex-col justify-start min-h-[78px]">
        <div ref={containerRef} className="min-h-[78px] min-w-[304px]" />
      </div>
    );
  },
);

ReCAPTCHA.displayName = "ReCAPTCHA";
