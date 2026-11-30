"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "./Icons";
import { nav, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-x pt-3 sm:pt-4">
        {/* هدر بیضی */}
        <div
          className={`flex h-16 items-center justify-between gap-2 rounded-full bg-header px-2.5 text-white ring-1 ring-white/10 transition-shadow duration-300 sm:px-5 ${
            scrolled
              ? "shadow-[0_18px_45px_-18px_rgba(11,45,107,0.75)]"
              : "shadow-[0_12px_30px_-22px_rgba(11,45,107,0.7)]"
          }`}
        >
          <a href="/" className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <img
              src="/logo-mark.png"
              alt="لوگوی کلینیک دندان‌پزشکی لبخند"
              className="h-11 w-11 object-contain drop-shadow-[0_0_7px_rgba(255,255,255,0.45)]"
            />
            <span className="leading-tight">
              <span className="block whitespace-nowrap font-display text-xl font-semibold uppercase leading-none tracking-[0.12em] text-white sm:text-2xl">
                Labkhand
              </span>
              <span className="mt-1 hidden whitespace-nowrap font-latin text-[9px] uppercase tracking-[0.38em] text-white/55 sm:block">
                Dental Clinic
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 xl:flex">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3 py-2 text-[13px] font-medium transition ${
                    active
                      ? "bg-white/15 text-white"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href="/register"
              className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2.5 text-[12px] font-semibold text-white transition hover:border-white/40 hover:bg-white/15 sm:inline-flex"
            >
              <Icon name="users" className="h-4 w-4" />
              ایجاد کاربری
            </a>
            <a
              href="/booking"
              className="hidden items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-extrabold text-navy transition hover:bg-accent hover:text-navy sm:inline-flex"
            >
              <Icon name="calendar" className="h-4 w-4" />
              رزرو نوبت
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "بستن منو" : "باز کردن منو"}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15 xl:hidden"
            >
              <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* منوی بازشو */}
        <div
          className={`overflow-hidden rounded-[1.75rem] border border-navy/10 bg-white shadow-card transition-[max-height,opacity,margin] duration-300 xl:hidden ${
            open ? "mt-2 max-h-[32rem] opacity-100" : "mt-0 max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col p-2.5">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-2xl px-3 py-2.5 text-sm font-medium transition ${
                    active
                      ? "bg-accent/25 text-accent-deep"
                      : "text-ink/80 hover:bg-cream hover:text-black"
                  }`}
                >
                  {item.label}
                  <Icon name="arrow" className="h-4 w-4 text-ink/25" />
                </a>
              );
            })}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-navy/10 pt-2.5">
              <a
                href="/register"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-2xl border border-navy/15 px-4 py-3 text-sm font-semibold text-ink"
              >
                <Icon name="users" className="h-4 w-4" />
                ایجاد کاربری
              </a>
              <a
                href="/booking"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-2xl bg-header px-4 py-3 text-sm font-extrabold text-white"
              >
                <Icon name="calendar" className="h-4 w-4" />
                رزرو نوبت
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
