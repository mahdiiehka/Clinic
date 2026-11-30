"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";
import { slides } from "@/lib/site";

const AUTOPLAY_MS = 1800;
const FADE_MS = 700;

/**
 * نوع جابه‌جایی اسلایدها:
 * "fade"  → کراس‌فید نرم (مثل اسلایدر سایت مرجع)
 * "slide" → حرکت افقی
 * برای تغییر، فقط همین مقدار را عوض کنید.
 */
const TRANSITION: "fade" | "slide" = "fade";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback((next: number) => {
    setIndex((next + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (slides.length < 2 || reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [reduceMotion, index]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") go(index + 1);
    if (e.key === "ArrowRight") go(index - 1);
  };

  const isFade = TRANSITION === "fade";
  const motion = reduceMotion
    ? "none"
    : isFade
      ? `opacity ${FADE_MS}ms ease-in-out`
      : `transform 700ms cubic-bezier(0.77, 0, 0.175, 1)`;

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="تصاویر کلینیک"
      onKeyDown={onKeyDown}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(delta) > 45) go(delta > 0 ? index - 1 : index + 1);
        touchX.current = null;
      }}
      className="relative isolate h-[100svh] min-h-[34rem] w-full overflow-hidden bg-black"
    >
      {/* لایه تصاویر */}
      {isFade ? (
        <div className="absolute inset-0">
          {slides.map((slide, i) => (
            <div
              key={slide.src}
              aria-hidden={i !== index}
              style={{ transition: motion }}
              className={`absolute inset-0 ${
                i === index ? "z-[1] opacity-100" : "z-0 opacity-0"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.src}
                alt={slide.alt}
                fetchPriority={i === 0 ? "high" : "low"}
                loading={i === 0 ? "eager" : "lazy"}
                draggable={false}
                style={{ objectPosition: slide.focus }}
                className="h-full w-full select-none object-contain md:scale-[1.07] md:object-cover"
              />
            </div>
          ))}
        </div>
      ) : (
        <div
          dir="ltr"
          className="absolute inset-0 flex will-change-transform"
          style={{
            transform: `translate3d(-${index * 100}%, 0, 0)`,
            transition: motion,
          }}
        >
          {slides.map((slide, i) => (
            <div
              key={slide.src}
              aria-hidden={i !== index}
              className="relative h-full w-full shrink-0 overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.src}
                alt={slide.alt}
                fetchPriority={i === 0 ? "high" : "low"}
                loading={i === 0 ? "eager" : "lazy"}
                draggable={false}
                style={{ objectPosition: slide.focus }}
                className="absolute inset-0 h-full w-full select-none object-contain md:scale-[1.07] md:object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {/* سایه روی عکس‌ها */}
      <div className="pointer-events-none absolute inset-0 bg-black/15" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-[#03080f]/80 via-[#06101f]/30 to-transparent" />

      {/* نام کلینیک به انگلیسی روی سایه‌ی پایین */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-5 pb-40 text-center sm:pb-44">
        <p className="font-latin text-[9px] uppercase tracking-[0.62em] text-white/65 sm:text-[11px]">
          Welcome to
        </p>

        <h1 className="mt-2 max-w-[96%] pl-[0.12em] font-display text-[clamp(2.7rem,10.5vw,7rem)] font-medium uppercase leading-[0.94] tracking-[0.1em] text-white [text-shadow:0_12px_40px_rgba(0,0,0,0.6)]">
          Labkhand
        </h1>

        <div className="mt-3 flex items-center gap-3 sm:mt-4">
          <span className="h-px w-10 bg-white/40 sm:w-16" />
          <p className="font-latin text-[9px] uppercase tracking-[0.55em] text-white/80 sm:text-[11px]">
            Dental Clinic
          </p>
          <span className="h-px w-10 bg-white/40 sm:w-16" />
        </div>
      </div>

      {/* دکمه سه‌بعدی رزرو (هم‌رنگ پس‌زمینه‌ی هیرو) */}
      <div className="absolute inset-x-0 bottom-16 z-20 flex justify-center sm:bottom-20">
        <div className="relative">
          <span className="absolute -inset-4 rounded-full bg-accent/15 blur-2xl" />
          <a
            href="/booking"
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-white/20 px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_-14px_rgba(0,0,0,0.45)] ring-1 ring-white/50 backdrop-blur-md transition-all duration-200 hover:bg-white/30 active:translate-y-[2px]"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
            <span className="relative grid h-6 w-6 place-items-center rounded-full bg-white/30">
              <Icon name="calendar" className="h-3.5 w-3.5 text-white" />
            </span>
            <span className="relative">رزرو نوبت</span>
            <Icon
              name="arrow"
              className="relative h-4 w-4 text-white/70 transition-transform duration-300 group-hover:-translate-x-1"
            />
          </a>
        </div>
      </div>

      {slides.length > 1 && (
        <>
          {/* فلش‌ها: پایین سمت راست، کنار هم */}
          <div className="absolute bottom-5 right-5 z-20 flex items-center gap-1 sm:bottom-6 sm:right-8">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="اسلاید قبلی"
              className="grid h-9 w-9 place-items-center text-white/70 transition hover:text-white"
            >
              <Icon name="chevron" className="h-6 w-6 -rotate-90" strokeWidth={1.4} />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="اسلاید بعدی"
              className="grid h-9 w-9 place-items-center text-white/70 transition hover:text-white"
            >
              <Icon name="chevron" className="h-6 w-6 rotate-90" strokeWidth={1.4} />
            </button>
          </div>

          {/* نقطه‌ها: پایین سمت چپ، عمودی */}
          <div className="absolute bottom-6 left-4 z-20 flex flex-col items-center gap-2 sm:bottom-8 sm:left-6">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => go(i)}
                aria-label={`نمایش اسلاید ${i + 1}`}
                aria-pressed={i === index}
                className={`h-[5px] w-[5px] transition-all duration-300 ${
                  i === index ? "bg-white" : "bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
