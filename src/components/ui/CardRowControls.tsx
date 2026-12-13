"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Controls for a sideways-scrolling row of cards (the home page product cards
 * and the pricing cards): arrow buttons on desktop, a small scroll bar on
 * phones and tablets. Both take a ref to the scrolling element, whose direct
 * children are the cards.
 */

type TrackRef = React.RefObject<HTMLDivElement | null>;

/** Two arrow buttons; each click scrolls the row by one card. */
export function CardRowArrows({ trackRef, label }: { trackRef: TrackRef; label: string }) {
  const go = (dir: 1 | -1) => {
    const track = trackRef.current;
    const [first, second] = (track?.children ?? []) as unknown as HTMLElement[];
    if (!track || !first || !second) return;
    track.scrollBy({ left: dir * (second.offsetLeft - first.offsetLeft), behavior: "smooth" });
  };

  return (
    <div className="hidden justify-end gap-[10px] lg:flex">
      {([-1, 1] as const).map((dir) => (
        <button
          key={dir}
          type="button"
          onClick={() => go(dir)}
          aria-label={`${dir < 0 ? "Previous" : "Next"} ${label}`}
          className="grid h-12 w-12 place-items-center rounded-xl bg-[#F2F2F2] text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
        >
          {dir < 0 ? <ChevronLeft size={18} aria-hidden="true" /> : <ChevronRight size={18} aria-hidden="true" />}
        </button>
      ))}
    </div>
  );
}

/**
 * A small bar whose dark part is as wide as the share of the row in view and
 * moves with it. Its style is set directly, so scrolling re-renders nothing.
 */
export function CardRowScrollBar({ trackRef }: { trackRef: TrackRef }) {
  const thumbRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!track || !thumb) return;

    const sync = () => {
      const first = track.firstElementChild as HTMLElement | null;
      const last = track.lastElementChild as HTMLElement | null;
      if (!first || !last) return;
      // Measured from the cards' layout positions, not scrollWidth: while the
      // cards slide in from the right, scrollWidth is far wider than the row.
      const { paddingLeft, paddingRight } = getComputedStyle(track);
      const width =
        last.offsetLeft + last.offsetWidth - first.offsetLeft + parseFloat(paddingLeft) + parseFloat(paddingRight);
      const visible = Math.min(1, track.clientWidth / width);
      const max = width - track.clientWidth;
      const progress = max > 0 ? Math.min(1, Math.max(0, track.scrollLeft / max)) : 0;
      thumb.style.width = `${visible * 100}%`;
      thumb.style.transform = `translateX(${progress * ((1 - visible) / visible) * 100}%)`;
    };

    sync();
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      track.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [trackRef]);

  return (
    <div aria-hidden="true" className="mx-auto mt-6 h-[3px] w-[120px] overflow-hidden rounded-full bg-[#E5E5E5] lg:hidden">
      <span ref={thumbRef} className="block h-full rounded-full bg-[#0A0A0A]" style={{ width: "33%" }} />
    </div>
  );
}
