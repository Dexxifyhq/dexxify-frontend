"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CALC_PRESETS, CALCULATOR, PRICING, type CalcMode } from "@/lib/content/pricing";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Pricing page, in the site's black-and-white style:
 * 1. Hero; on desktop the four promises sit in a brick wall as tilted pills.
 * 2. Price cards: a sideways-scrolling row built like the home page product
 *    cards (tab label overhanging the bottom), with arrow buttons.
 * 3. "Do the math": a fee calculator with three presets and a custom amount.
 * 4. What's included. 5. Large-volume call to action. 6. FAQ accordion.
 *
 * Animation rules (all play once; nothing animates under reduced motion):
 * - Headings and paragraphs don't animate.
 * - The promise pills start hidden only when motion is allowed
 *   (motion-safe:invisible) and are revealed by their fall, so they don't
 *   flash in place first.
 * - Arrows, checks and the FAQ toggle are drawn icons, not text characters
 *   (iPhones show those as emoji).
 */

/* eslint-disable @next/next/no-img-element -- decorative SVG illustrations */

const INK = "#0A0A0A";
const GREY = "#767676";
const BRICK = "#F2F2F2";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]";
const GET_STARTED_HREF = "/register";

// Price card colours cycle like the home page product cards.
const CARD = [
  { bg: "#0A0A0A", fg: "#FFFFFF", sub: "#A3A3A3", tab: "#E5E5E5", tabFg: INK },
  { bg: "#EDEDED", fg: INK, sub: "#5C5C5C", tab: INK, tabFg: "#FFFFFF" },
  { bg: "#262626", fg: "#FFFFFF", sub: "#A3A3A3", tab: "#F5F5F5", tabFg: INK },
  { bg: "#F5F5F5", fg: INK, sub: "#5C5C5C", tab: INK, tabFg: "#FFFFFF" },
  { bg: "#DCDCDC", fg: INK, sub: "#4A4A4A", tab: "#FFFFFF", tabFg: INK },
  { bg: "#161616", fg: "#FFFFFF", sub: "#A3A3A3", tab: "#E5E5E5", tabFg: INK },
];

// Card width plus the gap: one arrow click scrolls one card.
const CARD_STEP = 290 + 24;

/* ── Formatting ─────────────────────────────────────────────────────────── */

const num = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 2 });
const money = (n: number, unit: "naira" | "usdt") => (unit === "naira" ? `₦${num(n)}` : `${num(n)} USDT`);
// Two significant digits: 0.4%, 0.04%, 1.6%.
const percent = (fee: number, amount: number) =>
  `${((fee / amount) * 100).toLocaleString("en-US", { maximumSignificantDigits: 2 })}%`;

/** Keeps digits and one decimal point (2 places at most). */
function cleanAmount(input: string) {
  const [int = "", ...rest] = input.replace(/[^\d.]/g, "").split(".");
  const intPart = int.replace(/^0+(?=\d)/, "").slice(0, 12);
  return rest.length ? `${intPart}.${rest.join("").slice(0, 2)}` : intPart;
}

/** "1000000.5" → "1,000,000.5", keeping a trailing point while typing. */
function displayAmount(raw: string) {
  const [int, dec] = raw.split(".");
  const grouped = int ? Number(int).toLocaleString("en-US") : "";
  return dec === undefined ? grouped : `${grouped || "0"}.${dec}`;
}

/* ── Animations ─────────────────────────────────────────────────────────── */

function usePricingAnimations(scope: React.RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1024px)" },
        (ctx) => {
          const { motion, desktop } = ctx.conditions ?? {};
          if (!motion) return;

          // Promise pills fall from above the screen, spinning, and land at
          // their tilt in the brick wall.
          // Desktop and phones have their own walls; only the shown one falls.
          const shown = gsap.utils.toArray<HTMLElement>("[data-promise]").filter((el) => el.offsetParent !== null);
          shown.forEach((el, i) => {
            const rot = Number(el.dataset.rot || 0);
            gsap.fromTo(
              el,
              { y: "-110vh", rotate: rot + (i % 2 ? 60 : -60), autoAlpha: 1 },
              { y: 0, rotate: rot, duration: 2.2, delay: 0.6 + i * 0.15, ease: "elastic.out(0.75, 0.45)" },
            );
          });

          // Price cards. Desktop: they slide in from the right as a fanned
          // deck, like the home page cards. Phones: a simple fade-up.
          const cards = gsap.utils.toArray<HTMLElement>("[data-price-card]");
          const from = [500, 400, 300, 300, 200, 150];
          const tl = gsap.timeline({
            scrollTrigger: { trigger: "[data-price-track]", start: "top 70%", once: true },
          });
          cards.forEach((card, i) => {
            tl.fromTo(
              card,
              desktop ? { xPercent: from[i] ?? 150, opacity: 0 } : { y: 40, opacity: 0 },
              desktop
                ? { xPercent: 0, opacity: 1, duration: 1.5, ease: "back.out(1.2)" }
                : { y: 0, opacity: 1, duration: 0.9, ease: "expo.out" },
              i === 0 ? 0 : desktop ? "<0.25" : "<0.08",
            );
          });

          // Percentages count up from 0. Screen readers get the final value
          // from a hidden copy, so this span is aria-hidden.
          const counters = gsap.utils.toArray<HTMLElement>("[data-count]");
          counters.forEach((el) => {
            const to = Number(el.dataset.count);
            const dec = Number(el.dataset.decimals || 0);
            const suffix = el.dataset.suffix || "";
            const o = { v: 0 };
            el.textContent = o.v.toFixed(dec) + suffix;
            gsap.to(o, {
              v: to,
              duration: 1.4,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 85%", once: true },
              onUpdate: () => {
                el.textContent = o.v.toFixed(dec) + suffix;
              },
            });
          });

          // Included items pop in one after another.
          gsap.from("[data-included]", {
            y: 24,
            opacity: 0,
            scale: 0.94,
            duration: 0.7,
            ease: "back.out(1.6)",
            stagger: 0.06,
            scrollTrigger: { trigger: "[data-included]", start: "top 85%", once: true },
          });

          // If the motion setting changes, put the final numbers back.
          return () => {
            counters.forEach((el) => {
              const to = Number(el.dataset.count);
              el.textContent = to.toFixed(Number(el.dataset.decimals || 0)) + (el.dataset.suffix || "");
            });
          };
        },
      );
    },
    { scope },
  );
}

/* ── Small pieces ───────────────────────────────────────────────────────── */

function DotLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-6">
      <span className="h-px flex-1 bg-[#EAEAEA]" />
      <span className="flex items-center gap-[10px] text-[16px] text-[#0A0A0A] lg:text-[17px]">
        <span className="h-3 w-3 rounded-full bg-[#0A0A0A]" />
        {children}
      </span>
      <span className="h-px flex-1 bg-[#EAEAEA]" />
    </div>
  );
}

function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className={`w-fit rounded-2xl bg-[#0A0A0A] px-10 py-4 text-[17px] font-medium text-white transition-colors hover:bg-[#262626] ${FOCUS}`}
    >
      {children}
    </a>
  );
}

/* ── 1. Hero ────────────────────────────────────────────────────────────── */

// Phones: width of the brick left of each promise (px from the screen's
// edge) and the promise's tilt, so the pills sit staggered like the wall.
const MOBILE_WALL = [
  { left: 78, tilt: -4 },
  { left: 118, tilt: 3 },
  { left: 25, tilt: -2 },
  { left: 120, tilt: 3 },
];

function Hero() {
  const h = PRICING.hero;
  // Brick widths with the four promises set into the rows.
  const rows: (number | string)[][] = [
    [170, h.promises[0], 120, h.promises[1], 190],
    [240, 90, h.promises[2], 150, 210],
    [130, 260, h.promises[3], 230, 140],
  ];
  const tilts = [-7, 5, -3, 4];

  return (
    <section className="overflow-x-clip pt-16 lg:pt-24">
      <div className="mx-auto flex max-w-[760px] flex-col items-center px-6 text-center">
        <h1
          className="text-[42px] font-normal leading-[1.05] tracking-[-2px] text-[#0A0A0A] lg:text-[72px]"
        >
          {h.title[0]} <br className="hidden lg:block" />
          <span className="text-[#B5B5B5]">{h.title[1]}</span>
        </h1>
        <p
          className="mt-6 max-w-[520px] text-[16px] leading-[1.6] lg:text-[17px]"
          style={{ color: GREY }}
        >
          {h.text}
        </p>
        <div className="mt-9">
          <PrimaryButton href={GET_STARTED_HREF}>{h.cta}</PrimaryButton>
        </div>
      </div>

      {/* Desktop: the promises are pills set into a brick wall. */}
      <div className="mt-20 hidden flex-col gap-[14px] lg:flex" aria-label="What you don't pay for" role="list">
        {rows.map((row, r) => (
          <div key={r} className="flex justify-center gap-[14px]">
            {row.map((cell, i) => {
              if (typeof cell === "number") {
                return (
                  <span
                    key={i}
                    aria-hidden="true"
                    className="h-[76px] shrink-0 rounded-[15px]"
                    style={{ width: cell, background: BRICK }}
                  />
                );
              }
              const tilt = tilts[h.promises.indexOf(cell)];
              return (
                <span
                  key={i}
                  role="listitem"
                  data-promise
                  data-rot={tilt}
                  className="relative z-[1] flex h-[76px] shrink-0 items-center gap-3 rounded-[15px] bg-[#0A0A0A] px-8 text-[22px] text-white motion-safe:invisible"
                  style={{ transform: `rotate(${tilt}deg)` }}
                >
                  <Check aria-hidden="true" size={18} strokeWidth={2.2} />
                  {cell}
                </span>
              );
            })}
          </div>
        ))}
      </div>

      {/* Phones: one promise per row, between bricks that run off both
          edges of the screen. */}
      <ul className="mt-14 flex flex-col gap-[10px] lg:hidden" aria-label="What you don't pay for">
        {h.promises.map((p, i) => {
          const m = MOBILE_WALL[i];
          return (
            <li key={p} className="flex gap-[10px]" style={{ marginLeft: -20 }}>
              <span
                aria-hidden="true"
                className="h-[52px] shrink-0 rounded-[12px]"
                style={{ width: m.left + 20, background: BRICK }}
              />
              <span
                data-promise
                data-rot={m.tilt}
                className="relative z-[1] flex h-[52px] shrink-0 items-center gap-2 rounded-[12px] bg-[#0A0A0A] px-5 text-[16px] text-white motion-safe:invisible"
                style={{ transform: `rotate(${m.tilt}deg)` }}
              >
                <Check aria-hidden="true" size={15} strokeWidth={2.4} />
                {p}
              </span>
              <span
                aria-hidden="true"
                className="h-[52px] min-w-[60px] flex-1 rounded-[12px]"
                style={{ background: BRICK, marginRight: -20 }}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ── 2. Price cards ─────────────────────────────────────────────────────── */

function Prices() {
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const go = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * CARD_STEP, behavior: "smooth" });

  // Phones: a small scroll bar under the cards. Its thumb is as wide as the
  // share of cards in view and moves with the row. Set directly on the
  // element, so scrolling doesn't re-render the cards.
  const syncThumb = () => {
    const t = track.current;
    const b = thumb.current;
    if (!t || !b) return;
    const visible = t.clientWidth / t.scrollWidth;
    const max = t.scrollWidth - t.clientWidth;
    const progress = max > 0 ? t.scrollLeft / max : 0;
    b.style.width = `${visible * 100}%`;
    b.style.transform = `translateX(${progress * ((1 - visible) / visible) * 100}%)`;
  };
  useEffect(() => {
    syncThumb();
    window.addEventListener("resize", syncThumb);
    return () => window.removeEventListener("resize", syncThumb);
  }, []);

  return (
    <section aria-label="Fees" className="mt-16 overflow-x-clip lg:mt-28">
      {/* Arrows (desktop), right-aligned with the page's 1180px column. */}
      <div className="mx-auto hidden max-w-[1180px] justify-end gap-[10px] px-6 pb-6 lg:flex xl:px-0">
        {([-1, 1] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => go(dir)}
            aria-label={dir < 0 ? "Previous fees" : "Next fees"}
            className={`grid h-12 w-12 place-items-center rounded-xl bg-[#F2F2F2] text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5] ${FOCUS}`}
          >
            {dir < 0 ? <ChevronLeft size={18} aria-hidden="true" /> : <ChevronRight size={18} aria-hidden="true" />}
          </button>
        ))}
      </div>

      {/* The first card lines up with the column and the rest run off the
          right edge. The extra 10px of side padding keeps the tab overhang
          visible. The smooth-scroll library leaves sideways gestures here to
          the browser. */}
      <div
        ref={track}
        onScroll={syncThumb}
        data-price-track
        data-lenis-prevent-horizontal
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-[34px] pb-4 pt-2 [scroll-padding-left:34px] [scrollbar-width:none] xl:px-[max(34px,calc((100%_-_1180px)/2_+_10px))] xl:[scroll-padding-left:max(34px,calc((100%_-_1180px)/2_+_10px))] [&::-webkit-scrollbar]:hidden"
      >
        {PRICING.prices.map((p, i) => {
          const c = CARD[i % CARD.length];
          return (
            // Earlier cards sit above later ones while they overlap mid-slide.
            <article
              key={p.tab}
              data-price-card
              className="relative h-[500px] w-[290px] shrink-0 snap-start"
              style={{ zIndex: PRICING.prices.length - i }}
            >
              <div
                className="relative flex h-full flex-col overflow-hidden rounded-2xl px-7 pt-8"
                style={{ background: c.bg, color: c.fg }}
              >
                {p.count ? (
                  <>
                    <span className="sr-only">{p.value}</span>
                    <span
                      aria-hidden="true"
                      data-count={p.count.to}
                      data-decimals={p.count.decimals}
                      data-suffix={p.count.suffix}
                      className="relative z-[1] text-[72px] font-normal leading-none tracking-[-3px]"
                    >
                      {p.value}
                    </span>
                  </>
                ) : (
                  <span
                    className={`relative z-[1] font-normal leading-none ${
                      p.value.endsWith("%") ? "text-[72px] tracking-[-3px]" : "text-[40px] leading-[1.05] tracking-[-1.5px]"
                    }`}
                  >
                    {p.value}
                  </span>
                )}
                <p className="relative z-[1] mt-4 text-[15px] leading-[1.5]" style={{ color: c.sub }}>
                  {p.caption}
                </p>
                {p.note && (
                  <p className="relative z-[1] mt-3 text-[14px] leading-[1.5]" style={{ color: c.fg }}>
                    {p.note}
                  </p>
                )}
                {/* Sits at the bottom, cut off by the card's edges. */}
                <img
                  src={p.image}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-1/2 w-[330px] max-w-none -translate-x-1/2"
                />
              </div>
              {/* Tab label: overhangs the card by 10px on each side. */}
              <h3
                className="absolute -left-[10px] -right-[10px] bottom-[14px] z-[2] flex h-[68px] items-center rounded-xl px-7 text-[19px] font-normal"
                style={{
                  background: c.tab,
                  color: c.tabFg,
                  border: c.tab === "#FFFFFF" ? "1px solid #E5E5E5" : undefined,
                }}
              >
                {p.tab}
              </h3>
            </article>
          );
        })}
      </div>

      {/* Phones: scroll bar instead of arrows. */}
      <div aria-hidden="true" className="mx-auto mt-6 h-[3px] w-[120px] overflow-hidden rounded-full bg-[#E5E5E5] lg:hidden">
        <span ref={thumb} className="block h-full rounded-full bg-[#0A0A0A]" style={{ width: "33%" }} />
      </div>
    </section>
  );
}

/* ── 3. Do the math ─────────────────────────────────────────────────────── */

function Calculator() {
  const [mode, setMode] = useState<CalcMode>("payout");
  const [raw, setRaw] = useState(String(CALCULATOR.payout.defaultAmount));

  const f = CALCULATOR[mode];
  const amount = Number.parseFloat(raw) || 0;
  const ok = amount > 0;
  const fmt = (n: number) => money(n, f.unit);
  const receiver = f.who.replace(/^The /, "").replace(/^\w/, (s) => s.toUpperCase());
  const sentence = ok
    ? `${f.who} ${fmt(amount)}, and ${fmt(amount + f.fee)} leaves your balance.`
    : "Enter an amount to see the fee.";
  const active = CALC_PRESETS.findIndex((p) => p.mode === mode && p.amount === amount);

  const pickMode = (m: CalcMode) => {
    if (m === mode) return;
    setMode(m);
    setRaw(String(CALCULATOR[m].defaultAmount));
  };

  return (
    <section className="mx-auto mt-24 max-w-[1180px] px-6 lg:mt-32 xl:px-0">
      <DotLabel>{PRICING.math.label}</DotLabel>
      <div className="mt-10 grid overflow-hidden rounded-[28px] bg-[#0A0A0A] lg:mt-14 lg:grid-cols-[1.1fr_1fr]">
        {/* Inputs */}
        <div className="flex flex-col gap-8 p-6 text-white sm:p-8 lg:p-14">
          <div className="flex flex-col gap-3" role="radiogroup" aria-label="Examples">
            {CALC_PRESETS.map((p, i) => {
              const on = i === active;
              return (
                <button
                  key={p.label}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => {
                    setMode(p.mode);
                    setRaw(String(p.amount));
                  }}
                  className={`flex items-center justify-between gap-4 rounded-[14px] px-5 py-4 text-left text-[15px] transition-colors duration-300 lg:text-[16px] ${FOCUS}`}
                  style={on ? { background: "#FFFFFF", color: INK } : { background: "#1C1C1C", color: "#D4D4D4" }}
                >
                  {p.label}
                  {/* Radio circle: a ring, with a dot when selected. */}
                  <span
                    aria-hidden="true"
                    className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border-[1.5px]"
                    style={{ borderColor: on ? INK : "#5A5A5A" }}
                  >
                    {on && <span className="h-2 w-2 rounded-full bg-[#0A0A0A]" />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-[13px] text-[#8A8A8A]">Or try your own amount</span>
            <div className="flex gap-2 rounded-[14px] bg-[#1C1C1C] p-[6px]" role="radiogroup" aria-label="Type">
              {(Object.keys(CALCULATOR) as CalcMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  role="radio"
                  aria-checked={mode === m}
                  onClick={() => pickMode(m)}
                  className={`flex-1 rounded-[10px] py-[10px] text-[14px] transition-colors duration-300 ${FOCUS}`}
                  style={mode === m ? { background: "#FFFFFF", color: INK } : { color: "#A3A3A3" }}
                >
                  {CALCULATOR[m].label}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-3 rounded-[14px] border border-[#2A2A2A] px-5 py-4 focus-within:border-[#5A5A5A]">
              <span className="text-[20px] text-[#8A8A8A] lg:text-[22px]">{f.unit === "naira" ? "₦" : "USDT"}</span>
              <input
                inputMode="decimal"
                autoComplete="off"
                value={displayAmount(raw)}
                onChange={(e) => setRaw(cleanAmount(e.target.value))}
                aria-label={`Amount in ${f.unit === "naira" ? "Naira" : "USDT"}`}
                className="w-full min-w-0 bg-transparent text-[24px] tracking-[-0.5px] text-white outline-none lg:text-[28px]"
              />
            </label>
          </div>
        </div>

        {/* Result: a white receipt */}
        <div className="flex items-center justify-center bg-[#161616] p-6 sm:p-8 lg:p-14">
          <div className="w-full max-w-[400px] rounded-[20px] bg-white p-6 text-[#0A0A0A] shadow-[0_30px_60px_rgba(0,0,0,0.35)] sm:p-8">
            <span className="text-[13px]" style={{ color: GREY }}>
              Fee
            </span>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-3">
              <span className="text-[48px] leading-none tracking-[-2px] lg:text-[56px]">{fmt(f.fee)}</span>
              {ok && (
                <span className="text-[16px] lg:text-[18px]" style={{ color: GREY }}>
                  ({percent(f.fee, amount)})
                </span>
              )}
            </div>
            <dl className="mt-8 flex flex-col gap-3 border-t border-dashed border-[#DCDCDC] pt-6 text-[15px]">
              <div className="flex justify-between gap-4">
                <dt style={{ color: GREY }}>{receiver}</dt>
                <dd>{ok ? fmt(amount) : "—"}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt style={{ color: GREY }}>Fee</dt>
                <dd>{fmt(f.fee)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-[#EEEEEE] pt-3 font-medium">
                <dt>Leaves your balance</dt>
                <dd>{ok ? fmt(amount + f.fee) : "—"}</dd>
              </div>
            </dl>
            <p aria-live="polite" className="mt-6 text-[14px] leading-[1.55]" style={{ color: GREY }}>
              {sentence}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 4. Included ────────────────────────────────────────────────────────── */

function Included() {
  return (
    <section className="mx-auto mt-24 max-w-[1180px] px-6 lg:mt-32 xl:px-0">
      <DotLabel>{PRICING.included.label}</DotLabel>
      <ul className="mt-10 flex flex-wrap justify-center gap-3 lg:mt-12">
        {PRICING.included.items.map((it) => (
          <li
            key={it}
            data-included
            className="flex items-center gap-3 rounded-[15px] bg-[#F2F2F2] px-5 py-3 text-[16px] text-[#0A0A0A] lg:px-6 lg:py-4 lg:text-[18px]"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#0A0A0A] text-white">
              <Check aria-hidden="true" size={13} strokeWidth={2.6} />
            </span>
            {it}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── 5. Large volumes ───────────────────────────────────────────────────── */

function Volume() {
  const v = PRICING.volume;
  return (
    <section className="mx-auto mt-24 max-w-[1180px] px-6 lg:mt-32 xl:px-0">
      <div className="flex flex-col items-start gap-8 rounded-[28px] bg-[#F4F4F4] px-8 py-14 lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-20">
        <h2
          className="text-[36px] font-normal leading-[1.08] tracking-[-1.5px] text-[#0A0A0A] lg:text-[56px]"
        >
          {v.title[0]}
          <br />
          <span className="text-[#9A9A9A]">{v.title[1]}</span>
        </h2>
        <PrimaryButton href={v.href}>{v.cta}</PrimaryButton>
      </div>
    </section>
  );
}

/* ── 6. FAQ ─────────────────────────────────────────────────────────────── */

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto mt-24 grid max-w-[1180px] gap-10 px-6 pb-24 lg:mt-32 lg:grid-cols-[380px_1fr] lg:pb-32 xl:px-0">
      <h2
        className="text-[36px] font-normal leading-[1.1] tracking-[-1.2px] text-[#0A0A0A] lg:self-start lg:text-[46px]"
      >
        {PRICING.faq.title}
      </h2>
      <div className="flex flex-col">
        {PRICING.faq.items.map((it, i) => {
          const on = open === i;
          return (
            <div key={it.q} className="border-b border-[#EAEAEA]">
              <h3>
                <button
                  type="button"
                  id={`faq-q-${i}`}
                  aria-expanded={on}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpen(on ? null : i)}
                  className={`flex w-full items-center justify-between gap-6 py-6 text-left text-[17px] font-normal text-[#0A0A0A] lg:text-[19px] ${FOCUS}`}
                >
                  {it.q}
                  <span
                    aria-hidden="true"
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-[transform,background-color,color] duration-300 ${
                      on ? "rotate-45 bg-[#0A0A0A] text-white" : "bg-[#F2F2F2] text-[#0A0A0A]"
                    }`}
                  >
                    <Plus size={16} strokeWidth={2} />
                  </span>
                </button>
              </h3>
              {/* Opens smoothly by animating the grid row from 0fr to 1fr. */}
              <div
                id={`faq-a-${i}`}
                role="region"
                aria-labelledby={`faq-q-${i}`}
                inert={!on}
                className="grid transition-[grid-template-rows] duration-500 ease-out"
                style={{ gridTemplateRows: on ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <p className="max-w-[620px] pb-6 text-[16px] leading-[1.6]" style={{ color: GREY }}>
                    {it.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ── Page ───────────────────────────────────────────────────────────────── */

export default function PricingPage() {
  const root = useRef<HTMLElement>(null);
  usePricingAnimations(root);
  return (
    <main ref={root} className="overflow-x-clip bg-white">
      <Navbar />
      <Hero />
      <Prices />
      <Calculator />
      <Included />
      <Volume />
      <Faq />
      <Footer />
    </main>
  );
}
