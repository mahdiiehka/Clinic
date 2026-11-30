"use client";

import { useState } from "react";
import { Icon } from "./Icons";
import { faqs, site } from "@/lib/site";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white pb-20 pt-28 sm:pb-24 sm:pt-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/40 px-4 py-1.5 text-xs font-bold text-ink">
            <Icon name="shield" className="h-4 w-4" />
            سوالات متداول
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-snug tracking-tight text-navy sm:text-4xl">
            پاسخ پرسش‌های پرتکرار
          </h2>
          <p className="mt-4 leading-8 text-ink/65">
            اگر پاسخ سوال خود را پیدا نکردید، با ما تماس بگیرید؛ همکاران ما در ساعات کاری پاسخگو
            هستند.
          </p>

          <div className="mt-8 rounded-[1.75rem] border border-navy/10 bg-cream/60 p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-navy text-accent-soft">
                <Icon name="phone" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs text-ink/55">تماس مستقیم با پذیرش</p>
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="text-lg font-extrabold text-navy"
                  dir="ltr"
                >
                  {site.phone}
                </a>
              </div>
            </div>
            <a
              href="/booking"
              className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-xs font-bold text-ink shadow-soft transition hover:bg-mint"
            >
              <Icon name="calendar" className="h-4 w-4" />
              رزرو نوبت آنلاین
            </a>
          </div>
        </div>

        <div className="divide-y divide-navy/10 border-y border-navy/10">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-right"
                  >
                    <span
                      className={`text-sm font-bold transition sm:text-base ${
                        isOpen ? "text-ink" : "text-ink/75"
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition duration-300 ${
                        isOpen
                          ? "rotate-180 border-navy bg-navy text-white"
                          : "border-navy/15 bg-cream/60 text-ink"
                      }`}
                    >
                      <Icon name="chevron" className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 pl-12 text-sm leading-7 text-ink/60">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
