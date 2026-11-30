"use client";

import { useState } from "react";
import { Icon } from "./Icons";
import { services } from "@/lib/site";

const photos = [
  "/slides/treatment.jpg",
  "/slides/treatment-2.jpg",
  "/slides/treatment-3.jpg",
  "/about-banner.jpg",
  "/slides/clinic.jpg",
  "/slides/team.jpg",
];

const steps = [
  {
    title: "رزرو و مشاوره",
    desc: "آنلاین یا تلفنی نوبت بگیرید؛ کارشناس ما زمان مناسب را هماهنگ می‌کند.",
    icon: "calendar" as const,
  },
  {
    title: "معاینه و تصویربرداری",
    desc: "اسکن دیجیتال، عکس‌برداری و بررسی کامل وضعیت دندان و لثه.",
    icon: "sparkle" as const,
  },
  {
    title: "طرح درمان شفاف",
    desc: "گزینه‌ها، هزینه و زمان‌بندی به‌صورت مکتوب با شما مرور می‌شود.",
    icon: "shield" as const,
  },
  {
    title: "درمان و پیگیری",
    desc: "انجام درمان در محیطی آرام و پیگیری نتیجه پس از جلسات.",
    icon: "heart" as const,
  },
];

export default function Services() {
  const [index, setIndex] = useState(0);
  const [navDir, setNavDir] = useState<1 | -1>(1);

  const go = (d: 1 | -1) => {
    setNavDir(d);
    setIndex((i) => (i + d + services.length) % services.length);
  };

  const active = services[index];
  const prev = services[(index - 1 + services.length) % services.length];
  const next = services[(index + 1) % services.length];

  return (
    <section id="services" className="relative bg-cream pb-20 pt-24 sm:pb-24 sm:pt-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-bold text-navy shadow-[0_8px_24px_-20px_rgba(14,47,118,0.9)]">
            <Icon name="tooth" className="h-3.5 w-3.5 text-accent-deep" />
            خدمات کلینیک
          </span>
          <h1 className="mt-4 text-3xl font-extrabold leading-snug tracking-tight text-navy sm:text-4xl">
            هر آنچه برای یک لبخند سالم لازم دارید
          </h1>
          <p className="mt-3 text-[13px] leading-7 text-ink/55 sm:text-sm">
            از پیشگیری و ترمیم تا زیبایی و ایمپلنت؛ همه در یک مجموعه با تیم تخصصی.
          </p>
        </div>

        {/* اسلایدر خدمات */}
        <div className="relative mt-10">
          <div className="flex items-center justify-center gap-2 sm:gap-5">
            {/* قبلی */}
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="خدمت قبلی"
              className="relative hidden h-[300px] w-[15%] max-w-[160px] shrink-0 overflow-hidden rounded-[1.5rem] opacity-60 transition hover:opacity-85 md:block lg:h-[360px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photos[(index - 1 + photos.length) % photos.length]}
                alt={prev.title}
                className="h-full w-full object-cover"
              />
            </button>

            {/* کارت فعال */}
            <div className="relative w-full max-w-[380px] shrink-0 sm:max-w-[420px]">
              <div
                key={index}
                className={`relative aspect-[3/4] overflow-hidden rounded-[1.75rem] border border-navy/10 bg-white shadow-[0_35px_70px_-55px_rgba(23,43,77,0.75)] ${
                  navDir === 1 ? "animate-[cardNext_450ms_ease-out]" : "animate-[cardPrev_450ms_ease-out]"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photos[index % photos.length]}
                  alt={active.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b33]/80 via-[#0b1b33]/10 to-transparent" />

                {active.badge && (
                  <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold text-navy backdrop-blur">
                    {active.badge}
                  </span>
                )}

                <div className="absolute inset-x-4 bottom-4 text-white">
                  <p className="text-[10px] uppercase tracking-[0.35em] text-white/60">
                    Service
                  </p>
                  <h2 className="mt-1 text-lg font-extrabold">{active.title}</h2>
                </div>
              </div>

              {/* فلش‌ها */}
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="خدمت قبلی"
                className="absolute -right-4 top-1/2 z-30 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-navy/10 bg-white text-navy shadow-card transition hover:bg-cream sm:-right-5 sm:h-11 sm:w-11"
              >
                <Icon name="chevron" className="h-5 w-5 -rotate-90" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="خدمت بعدی"
                className="absolute -left-4 top-1/2 z-30 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-navy/10 bg-white text-navy shadow-card transition hover:bg-cream sm:-left-5 sm:h-11 sm:w-11"
              >
                <Icon name="chevron" className="h-5 w-5 rotate-90" />
              </button>
            </div>

            {/* بعدی */}
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="خدمت بعدی"
              className="relative hidden h-[300px] w-[15%] max-w-[160px] shrink-0 overflow-hidden rounded-[1.5rem] opacity-60 transition hover:opacity-85 md:block lg:h-[360px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photos[(index + 1) % photos.length]}
                alt={next.title}
                className="h-full w-full object-cover"
              />
            </button>
          </div>

          {/* توضیح خدمت */}
          <div className="mx-auto mt-6 max-w-xl text-center">
            <p className="text-[13px] leading-7 text-ink/60">{active.desc}</p>
            <a
              href="/booking"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-header px-5 py-2.5 text-xs font-bold text-white transition hover:bg-navy"
            >
              <Icon name="calendar" className="h-4 w-4" />
              رزرو این خدمت
            </a>
          </div>

          {/* نقطه‌ها */}
          <div className="mt-5 flex items-center justify-center gap-2">
            {services.map((service, i) => (
              <button
                key={service.title}
                type="button"
                onClick={() => {
                  setNavDir(i > index ? 1 : -1);
                  setIndex(i);
                }}
                aria-label={`نمایش ${service.title}`}
                aria-pressed={i === index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-6 bg-header" : "w-2 bg-navy/20 hover:bg-navy/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* مسیر درمان */}
        <div className="mt-14 rounded-[2rem] border border-navy/10 bg-white p-6 sm:p-9">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-xl font-extrabold text-navy sm:text-2xl">مسیر درمان شما</h2>
            <p className="text-[11px] font-medium text-ink/45">۴ قدم ساده تا لبخند تازه</p>
          </div>

          <ol className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="relative">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-mint text-navy ring-1 ring-navy/10">
                    <Icon name={step.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-bold text-ink/35">
                    قدم {["اول", "دوم", "سوم", "چهارم"][i]}
                  </span>
                </div>
                <h3 className="mt-4 text-[13px] font-bold text-navy">{step.title}</h3>
                <p className="mt-1.5 text-[11.5px] leading-6 text-ink/55">{step.desc}</p>
                {i < steps.length - 1 && (
                  <span className="absolute left-0 top-5 hidden h-px w-6 bg-navy/15 lg:block" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
