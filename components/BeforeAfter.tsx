"use client";

import { useState } from "react";
import { Icon } from "./Icons";

/**
 * گالری نمونه‌کار — عکس‌های واقعی درمان‌ها در قالب اسلایدر سه‌تایی
 * (کارت وسط بزرگ + دو پیش‌نمایش کنار + فلش و نقطه).
 */

const cases = [
  { id: 1, img: "/cases/case-1.webp", title: "فول موث ایمپلنت", note: "بازسازی کامل قوس فک", count: "۱۲ واحد", duration: "۵ ماه" },
  { id: 2, img: "/cases/case-2.webp", title: "ایمپلنت دیجیتال", note: "نصب فیکسچرها با گاید جراحی", count: "۸ ایمپلنت", duration: "۴ ماه" },
  { id: 3, img: "/cases/case-3.webp", title: "طراحی لبخند", note: "هماهنگی فرم و رنگ دندان‌ها", count: "۱۰ واحد", duration: "۳ جلسه" },
  { id: 4, img: "/cases/case-4.webp", title: "لمینت سرامیکی", note: "لمینت نازک با تراش حداقلی", count: "۸ دندان", duration: "۲ جلسه" },
  { id: 5, img: "/cases/case-5.webp", title: "روکش زیرکونیا", note: "بازسازی دندان‌های سایش‌یافته", count: "۶ واحد", duration: "۳ جلسه" },
  { id: 6, img: "/cases/case-6.webp", title: "بلیچینگ", note: "رنگ طبیعی B1 پس از درمان", count: "کل قوس", duration: "۱ جلسه" },
  { id: 7, img: "/cases/case-7.webp", title: "اسمایل میک‌اور", note: "اصلاح فرم لبه‌ی دندان‌ها", count: "۱۰ دندان", duration: "۲ جلسه" },
  { id: 8, img: "/cases/case-8.webp", title: "ترمیم و کامپوزیت", note: "بازسازی زیبایی دندان‌های قدامی", count: "۴ دندان", duration: "۱ جلسه" },
];

export default function BeforeAfter() {
  const [index, setIndex] = useState(0);
  const [navDir, setNavDir] = useState<1 | -1>(1);

  const go = (d: 1 | -1) => {
    setNavDir(d);
    setIndex((i) => (i + d + cases.length) % cases.length);
  };

  const active = cases[index];
  const prev = cases[(index - 1 + cases.length) % cases.length];
  const next = cases[(index + 1) % cases.length];

  return (
    <section id="results" className="relative overflow-hidden bg-white pb-20 pt-24 sm:pb-24 sm:pt-28">
      <div className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-sky/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-sage/30 blur-3xl" />

      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            گالری قبل و بعد
          </h1>
        </div>

        {/* اسلایدر */}
        <div className="relative mt-10">
          <div className="flex items-center justify-center gap-2 sm:gap-5">
            {/* قبلی */}
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="نمونه قبلی"
              className="relative hidden h-[300px] w-[15%] max-w-[160px] shrink-0 overflow-hidden rounded-[1.5rem] opacity-60 transition hover:opacity-90 md:block lg:h-[360px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={prev.img} alt={prev.title} className="h-full w-full object-cover" />
            </button>

            {/* کارت فعال */}
            <div className="relative w-full max-w-[380px] shrink-0 sm:max-w-[420px]">
              <div
                key={index}
                className={`relative aspect-[3/4] overflow-hidden rounded-[1.75rem] border border-navy/10 bg-white shadow-[0_35px_70px_-55px_rgba(23,43,77,0.75)] ${
                  navDir === 1
                    ? "animate-[cardNext_450ms_ease-out]"
                    : "animate-[cardPrev_450ms_ease-out]"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.img}
                  alt={active.title}
                  className="h-full w-full object-cover"
                />

              </div>

              {/* فلش‌ها */}
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="اسلاید قبلی"
                className="absolute -right-4 top-1/2 z-30 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-navy/10 bg-white text-navy shadow-card transition hover:bg-cream sm:-right-5 sm:h-11 sm:w-11"
              >
                <Icon name="chevron" className="h-5 w-5 -rotate-90" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="اسلاید بعدی"
                className="absolute -left-4 top-1/2 z-30 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-navy/10 bg-white text-navy shadow-card transition hover:bg-cream sm:-left-5 sm:h-11 sm:w-11"
              >
                <Icon name="chevron" className="h-5 w-5 rotate-90" />
              </button>
            </div>

            {/* بعدی */}
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="نمونه بعدی"
              className="relative hidden h-[300px] w-[15%] max-w-[160px] shrink-0 overflow-hidden rounded-[1.5rem] opacity-60 transition hover:opacity-90 md:block lg:h-[360px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={next.img} alt={next.title} className="h-full w-full object-cover" />
            </button>
          </div>

          {/* توضیح */}
          <div className="mx-auto mt-6 max-w-xl text-center">
            <h2 className="text-sm font-extrabold text-navy sm:text-base">{active.title}</h2>
            <p className="mt-1.5 text-[12px] leading-6 text-ink/50">
              {active.note} · {active.count} · {active.duration}
            </p>
          </div>

          {/* نقطه‌ها */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {cases.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setNavDir(i > index ? 1 : -1);
                  setIndex(i);
                }}
                aria-label={`نمایش ${item.title}`}
                aria-pressed={i === index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-6 bg-header" : "w-2 bg-navy/20 hover:bg-navy/40"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] bg-header px-6 py-5 text-white">
          <p className="text-sm leading-7 text-white/80">
            نتیجه‌ی هر بیمار متفاوت است؛ برای برآورد دقیق، معاینه و عکس‌برداری لازم است.
          </p>
          <a
            href="/booking"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-navy transition hover:bg-accent"
          >
            <Icon name="calendar" className="h-4 w-4" />
            رزرو نوبت
          </a>
        </div>
      </div>
    </section>
  );
}
