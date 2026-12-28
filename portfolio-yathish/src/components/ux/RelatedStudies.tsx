"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { accent, panel } from "@/components/ux/Story";

export interface RelatedStudyCard {
  slug: string;
  title: string;
  category: string;
  href: string;
  coverImage: string;
  coverAlt: string;
}

export function RelatedStudies({
  items,
  exploreHref,
}: {
  items: RelatedStudyCard[];
  exploreHref: string;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startScrollLeft: 0,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(items.length > 1);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const update = () => {
      setCanPrev(el.scrollLeft > 4);
      setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items.length]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(260, Math.round(el.clientWidth * 0.75));
    el.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  useEffect(() => {
    if (!isDragging) return;

    const onMove = (e: PointerEvent) => {
      const state = dragStateRef.current;
      const el = scrollerRef.current;
      if (!state.active || !el) return;
      const deltaX = e.clientX - state.startX;
      if (Math.abs(deltaX) > 6) {
        state.moved = true;
      }
      if (state.moved) {
        el.scrollLeft = state.startScrollLeft - deltaX;
      }
    };

    const onEnd = () => {
      dragStateRef.current.active = false;
      setIsDragging(false);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onEnd);
    window.addEventListener("pointercancel", onEnd);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onEnd);
      window.removeEventListener("pointercancel", onEnd);
    };
  }, [isDragging]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = scrollerRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
    };
    setIsDragging(true);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragStateRef.current.moved = false;
    }
  };

  if (!items.length) return null;

  return (
    <section
      aria-labelledby="related-case-studies-heading"
      className="mt-10 pt-8 border-t border-zinc-200 dark:border-zinc-800"
    >
      <div className="flex items-end justify-between gap-4 mb-5">
        <div className="min-w-0">
          <h2
            id="related-case-studies-heading"
            className="mt-1 text-xl sm:text-2xl font-bold tracking-tight"
          >
            Related case studies
          </h2>
        </div>

        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Scroll related case studies left"
            className={
              panel +
              " w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-amber-500 disabled:hover:border-zinc-200 dark:disabled:hover:border-zinc-800"
            }
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Scroll related case studies right"
            className={
              panel +
              " w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-amber-500 disabled:hover:border-zinc-200 dark:disabled:hover:border-zinc-800"
            }
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onPointerDown={handlePointerDown}
        onClickCapture={handleClickCapture}
        className={
          "no-scrollbar flex gap-4 overflow-x-auto overscroll-x-contain select-none pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 " +
          (isDragging
            ? "cursor-grabbing"
            : "cursor-grab snap-x snap-mandatory scroll-smooth")
        }
      >
        {items.map((item) => (
          <Link
            key={item.slug}
            href={item.href}
            draggable={false}
            className={
              panel +
              " group flex flex-col w-[235px] sm:w-[260px] shrink-0 snap-start p-3 gap-3 min-w-0 [overflow-wrap:anywhere] hover:border-amber-500 transition-colors"
            }
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800">
              {item.coverImage ? (
                <img
                  src={item.coverImage}
                  alt={item.coverAlt}
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-500/10 via-zinc-100 to-zinc-200 dark:from-amber-400/10 dark:via-zinc-800 dark:to-zinc-900 px-3 text-center text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  {item.category}
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col gap-1.5 min-w-0">
              <span className="text-[11px] font-mono uppercase tracking-wider text-gradient-accent font-bold truncate">
                {item.category}
              </span>
              <h3 className="text-sm sm:text-[15px] font-semibold leading-snug line-clamp-2 text-zinc-900 dark:text-zinc-100 group-hover:text-amber-800 dark:group-hover:text-amber-400 transition-colors">
                {item.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
