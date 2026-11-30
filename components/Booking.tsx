"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./Icons";
import { bookingServices, reviews, site } from "@/lib/site";

/* ————————————————— انواع و داده‌ها ————————————————— */

type Day = { key: string; weekday: string; day: string; month: string; free: number };

type Appointment = {
  reference: string;
  name: string;
  phone: string;
  service: string;
  day: Day;
  time: string;
};

type StoredAppointment = Appointment & { createdAt?: string };

const SLOT_TIMES = [
  "۰۹:۰۰", "۰۹:۳۰", "۱۰:۰۰", "۱۰:۳۰", "۱۱:۰۰",
  "۱۱:۳۰", "۱۲:۰۰", "۱۲:۳۰", "۱۴:۰۰", "۱۴:۳۰",
  "۱۵:۰۰", "۱۵:۳۰", "۱۶:۰۰", "۱۶:۳۰", "۱۷:۰۰",
];

const FULL_SLOTS = new Set([3, 6, 7, 12]);

const faDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
const toFa = (value: string | number) =>
  String(value).replace(/\d/g, (d) => faDigits[Number(d)]);
const toEn = (value: string) =>
  value
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));

const formatFaPhone = (phone: string) => {
  const fa = toFa(phone);
  return fa.length === 11 ? `${fa.slice(0, 4)} ${fa.slice(4, 7)} ${fa.slice(7)}` : fa;
};

const fieldBase =
  "h-12 w-full rounded-xl border bg-white px-4 text-sm text-ink outline-none transition placeholder:text-ink/30 focus:ring-4";
const fieldOk = "border-navy/15 focus:border-header focus:ring-header/10";
const fieldErr = "border-red-300 bg-red-50/40 focus:border-red-400 focus:ring-red-100";

/* ————————————————— فهرست نوبت‌های من ————————————————— */

function MineList({ items }: { items: StoredAppointment[] }) {
  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-navy/15 bg-[#fbfdfe] px-4 py-6 text-center text-xs text-ink/50">
        هنوز نوبتی ثبت نکرده‌اید. پس از تکمیل فرم، نوبت‌های شما در این بخش نمایش داده می‌شود.
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {items
        .slice()
        .reverse()
        .map((item, i) => (
          <li
            key={`${item.reference}-${i}`}
            className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-xl border border-navy/10 bg-white px-4 py-3"
          >
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-navy">{item.service}</p>
              <p className="mt-0.5 text-[11px] text-ink/55">
                {item.day.weekday} {item.day.day} {item.day.month} — ساعت {item.time}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-700">
                در انتظار تأیید
              </span>
              <span className="text-[10px] tracking-widest text-ink/35" dir="ltr">
                {item.reference}
              </span>
            </div>
          </li>
        ))}
    </ul>
  );
}

/* ————————————————— کامپوننت اصلی ————————————————— */

export default function Booking() {
  const [days, setDays] = useState<Day[]>([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    day: "",
    time: "",
    save: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Appointment | null>(null);
  const [mine, setMine] = useState<StoredAppointment[]>([]);
  const [showMine, setShowMine] = useState(false);
  const patientRef = useRef<HTMLDivElement | null>(null);
  const reviewsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const list: Day[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let offset = 0;

    while (list.length < 6) {
      const date = new Date(today);
      date.setDate(today.getDate() + offset);
      offset += 1;
      if (date.getDay() === 5) continue; // جمعه تعطیل است

      list.push({
        key: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
          date.getDate(),
        ).padStart(2, "0")}`,
        weekday: new Intl.DateTimeFormat("fa-IR", { weekday: "long" }).format(date),
        day: new Intl.DateTimeFormat("fa-IR", { day: "2-digit" }).format(date),
        month: new Intl.DateTimeFormat("fa-IR", { month: "long" }).format(date),
        free: [0, 5, 4, 3, 5, 2][list.length] ?? 4,
      });
    }

    setDays(list);
    loadMine();
  }, []);

  const loadMine = () => {
    try {
      const raw = localStorage.getItem("labkhand-appointments");
      setMine(raw ? JSON.parse(raw) : []);
    } catch {
      setMine([]);
    }
  };

  const selectedDay = useMemo(() => days.find((d) => d.key === form.day), [days, form.day]);

  const nameOk = form.name.trim().length >= 3;
  const phoneOk = /^09\d{9}$/.test(toEn(form.phone).replace(/\D/g, ""));

  const steps = [
    { label: "ثبت کاربری", done: true },
    { label: "زمان نوبت", done: Boolean(form.day && form.time) },
    { label: "اطلاعات بیمار", done: nameOk && phoneOk && Boolean(form.service) },
    { label: "ثبت نوبت", done: false },
  ];
  const currentStep = steps.findIndex((s) => !s.done);

  const update = (field: keyof typeof form, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateSlot = () => {
    const next: Record<string, string> = {};
    if (!form.day) next.day = "لطفاً تاریخ مراجعه را انتخاب نمایید.";
    if (!form.time) next.time = "لطفاً ساعت مراجعه را انتخاب نمایید.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goToPatient = () => {
    if (!validateSlot()) return;
    patientRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const validateAll = () => {
    const next: Record<string, string> = {};
    if (!form.day) next.day = "لطفاً تاریخ مراجعه را انتخاب نمایید.";
    if (!form.time) next.time = "لطفاً ساعت مراجعه را انتخاب نمایید.";
    if (!nameOk) next.name = "لطفاً نام و نام خانوادگی خود را کامل وارد نمایید.";
    if (!phoneOk) next.phone = "شماره همراه معتبر نیست؛ نمونه: ۰۹۱۲۱۲۳۴۵۶۷.";
    if (!form.service) next.service = "لطفاً خدمت موردنظر را انتخاب نمایید.";
    return next;
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validateAll();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      if (next.day || next.time) window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const appointment: Appointment = {
      reference: `LB-${String(Date.now()).slice(-6)}`,
      name: form.name.trim(),
      phone: toEn(form.phone).replace(/\D/g, ""),
      service: form.service,
      day: selectedDay ?? { key: form.day, weekday: "", day: "", month: "", free: 0 },
      time: form.time,
    };

    try {
      const raw = localStorage.getItem("labkhand-appointments");
      const list = raw ? JSON.parse(raw) : [];
      list.push({ ...appointment, createdAt: new Date().toISOString() });
      localStorage.setItem("labkhand-appointments", JSON.stringify(list));
    } catch {
      /* ذخیره‌ی محلی اختیاری است */
    }

    loadMine();
    setSubmitted(appointment);
    setShowMine(true);
  };

  const reset = () => {
    setSubmitted(null);
    setForm({ name: "", phone: "", service: "", day: "", time: "", save: false });
    setErrors({});
  };

  const scrollReviews = (direction: 1 | -1) => {
    const el = reviewsRef.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl";
    const step = el.clientWidth * 0.9;
    el.scrollBy({ left: (rtl ? -1 : 1) * direction * step, behavior: "smooth" });
  };

  return (
    <section id="booking" className="relative bg-white pb-20 pt-24 sm:pt-28">
      <div className="container-x mx-auto max-w-3xl">
        {submitted ? (
          /* ————— تأیید نهایی ————— */
          <div className="py-4 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
              <Icon name="check" className="h-8 w-8" strokeWidth={2.4} />
            </div>
            <h1 className="mt-5 text-xl font-extrabold text-navy">نوبت شما با موفقیت ثبت شد</h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-ink/60">
              {submitted.name} گرامی، اطلاعات نوبت برای شما ارسال خواهد شد. همکاران ما جهت تأیید
              نهایی با شماره{" "}
              <span dir="ltr" className="font-bold text-navy">
                {formatFaPhone(submitted.phone)}
              </span>{" "}
              تماس می‌گیرند.
            </p>

            <dl className="mx-auto mt-7 max-w-md divide-y divide-navy/10 overflow-hidden rounded-2xl border border-navy/10 text-right text-sm">
              <div className="flex items-center justify-between gap-4 bg-[#f8fbfd] px-4 py-3">
                <dt className="text-[12px] text-ink/50">شماره پیگیری</dt>
                <dd className="font-extrabold tracking-widest text-navy" dir="ltr">
                  {submitted.reference}
                </dd>
              </div>
              {[
                { k: "خدمت", v: submitted.service },
                {
                  k: "تاریخ مراجعه",
                  v: `${submitted.day.weekday} ${submitted.day.day} ${submitted.day.month}`,
                },
                { k: "ساعت مراجعه", v: submitted.time },
              ].map((row) => (
                <div key={row.k} className="flex items-center justify-between gap-4 px-4 py-3">
                  <dt className="text-[12px] text-ink/50">{row.k}</dt>
                  <dd className="font-bold text-navy">{row.v}</dd>
                </div>
              ))}
            </dl>

            <div className="mx-auto mt-6 max-w-md text-right">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-navy">نوبت‌های شما</h2>
                <button
                  type="button"
                  onClick={() => setShowMine((v) => !v)}
                  className="text-[11px] font-bold text-header hover:underline"
                >
                  {showMine ? "بستن" : "نمایش"}
                </button>
              </div>
              {showMine && <MineList items={mine} />}
            </div>

            <div className="mx-auto mt-6 grid max-w-md gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={reset}
                className="rounded-xl border border-navy/15 px-4 py-3 text-sm font-bold text-navy transition hover:bg-cream"
              >
                ثبت نوبت جدید
              </button>
              <a
                href="/contact"
                className="flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 text-sm font-bold text-white transition hover:bg-navy-soft"
              >
                <Icon name="phone" className="h-4 w-4" />
                ارتباط با پذیرش
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            {/* ————— سربرگ ————— */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cream ring-1 ring-navy/10">
                  <img src="/logo-mark.png" alt="" className="h-6 w-6 object-contain" />
                </span>
                <div>
                  <p className="text-base font-extrabold text-navy">شعبه مرکزی</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] text-ink/50">
                    <span className="text-amber-500">★★★★★</span>
                    <span className="font-bold text-navy">۴٫۹</span>
                    (۱۲ نظر)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowMine((v) => !v)}
                  aria-expanded={showMine}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-navy/10 bg-white px-3 py-2.5 text-[11px] font-bold text-navy transition hover:bg-cream"
                >
                  <Icon name="calendar" className="h-4 w-4 text-accent-deep" />
                  نوبت‌های من
                  {mine.length > 0 && (
                    <span className="grid h-5 min-w-5 place-items-center rounded-full bg-header px-1 text-[10px] text-white">
                      {toFa(mine.length)}
                    </span>
                  )}
                </button>
                <a
                  href="/contact"
                  aria-label="آدرس و نقشه"
                  className="grid h-10 w-10 place-items-center rounded-xl border border-navy/10 text-navy transition hover:bg-cream"
                >
                  <Icon name="pin" className="h-5 w-5" />
                </a>
              </div>
            </div>

            {showMine && (
              <div className="mt-3 rounded-2xl border border-navy/10 bg-[#f8fbfd] p-3">
                <MineList items={mine} />
              </div>
            )}

            {/* ————— مراحل ————— */}
            <ol className="mt-7 flex items-center gap-1.5 text-[9px] sm:gap-3 sm:text-[11px]">
              {steps.map((step, i) => (
                <li key={step.label} className="flex items-center gap-1 sm:gap-2">
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[9px] font-bold sm:h-6 sm:w-6 sm:text-[10px] ${
                      step.done
                        ? "bg-header text-white"
                        : i === currentStep
                          ? "bg-accent/40 text-navy ring-2 ring-accent/60"
                          : "bg-cream text-ink/45"
                    }`}
                  >
                    {step.done ? <Icon name="check" className="h-3 w-3" strokeWidth={3} /> : i + 1}
                  </span>
                  <span
                    className={`whitespace-nowrap ${
                      step.done || i === currentStep ? "font-bold text-navy" : "text-ink/40"
                    }`}
                  >
                    {step.label}
                  </span>
                  {i < steps.length - 1 && (
                    <span className="mx-0.5 h-px w-3 bg-navy/15 sm:mx-1 sm:w-8" />
                  )}
                </li>
              ))}
            </ol>

            {/* ————— انتخاب روز ————— */}
            <h1 className="mt-8 text-lg font-extrabold text-navy sm:text-xl">
              تاریخ و ساعت نوبت خود را انتخاب کنید.
            </h1>
            <p className="mt-2 text-[13px] leading-6 text-ink/55">
              برای مشاهده‌ی نوبت‌های آزاد، روز موردنظر را انتخاب نمایید. جمعه‌ها کلینیک تعطیل است.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {days.length === 0
                ? Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="h-[92px] animate-pulse rounded-xl bg-cream" />
                  ))
                : days.map((day) => {
                    const active = form.day === day.key;
                    const full = day.free === 0;
                    return (
                      <button
                        key={day.key}
                        type="button"
                        disabled={full}
                        onClick={() => update("day", day.key)}
                        aria-pressed={active}
                        className={`rounded-xl border px-1 py-2.5 text-center transition ${
                          full
                            ? "cursor-not-allowed border-navy/5 bg-navy/[0.02] text-ink/25"
                            : active
                              ? "border-header bg-[#eef5fd] text-header ring-1 ring-header/30"
                              : "border-navy/10 bg-white text-navy hover:border-header/40 hover:bg-[#f8fbfe]"
                        }`}
                      >
                        <span className="block text-[10px] opacity-70">{day.weekday}</span>
                        <span className="mt-0.5 block text-base font-extrabold">{day.day}</span>
                        <span className="block text-[9px] opacity-60">{day.month}</span>
                        <span
                          className={`mt-1 block text-[9px] font-bold ${
                            full ? "text-ink/30" : "text-emerald-600"
                          }`}
                        >
                          {full ? "تکمیل" : `${toFa(day.free)} نوبت`}
                        </span>
                      </button>
                    );
                  })}
            </div>
            {errors.day && <p className="mt-2 text-[11px] text-red-600">{errors.day}</p>}

            {/* ————— انتخاب ساعت ————— */}
            <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-5">
              {SLOT_TIMES.map((time, i) => {
                const full = FULL_SLOTS.has(i);
                const active = form.time === time;
                return (
                  <button
                    key={time}
                    type="button"
                    disabled={full}
                    onClick={() => update("time", time)}
                    aria-pressed={active}
                    className={`rounded-lg border py-2.5 text-xs font-bold transition ${
                      full
                        ? "cursor-not-allowed border-navy/5 bg-navy/[0.02] text-ink/25 line-through"
                        : active
                          ? "border-header bg-header text-white shadow-[0_8px_16px_-10px_rgba(49,92,129,0.9)]"
                          : "border-header/30 bg-white text-header hover:border-header hover:bg-[#f4f9ff]"
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
            {errors.time && <p className="mt-2 text-[11px] text-red-600">{errors.time}</p>}

            <button
              type="button"
              onClick={goToPatient}
              className="mt-4 rounded-xl bg-[#eef5fd] px-5 py-2.5 text-xs font-bold text-header transition hover:bg-[#e2eefb]"
            >
              برو به نوبت بعدی
            </button>

            <div className="my-8 h-px bg-navy/10" />

            {/* ————— اطلاعات بیمار ————— */}
            <div ref={patientRef} className="scroll-mt-28">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-navy">اطلاعات بیمار</h2>
                <span className="flex items-center gap-1.5 rounded-full bg-cream/70 px-3 py-1.5 text-[11px] text-ink/55">
                  <Icon name="clock" className="h-3.5 w-3.5" />
                  زمان نوبت:
                  <span className="font-bold text-navy">
                    {selectedDay ? `${selectedDay.weekday} ${selectedDay.day}` : "انتخاب نشده"}
                    {form.time ? ` — ${form.time}` : ""}
                  </span>
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-[12px] font-bold text-navy">
                    نام و نام خانوادگی <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="فروغ قانع"
                    aria-invalid={Boolean(errors.name)}
                    className={`${fieldBase} ${errors.name ? fieldErr : fieldOk}`}
                  />
                  {errors.name && <p className="mt-1.5 text-[11px] text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="mb-2 block text-[12px] font-bold text-navy">
                    شماره موبایل <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="phone"
                    inputMode="tel"
                    dir="ltr"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="۰۹۱۲۱۲۳۴۵۶۷"
                    aria-invalid={Boolean(errors.phone)}
                    className={`${fieldBase} text-left ${errors.phone ? fieldErr : fieldOk}`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-[11px] text-red-600">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="service" className="mb-2 block text-[12px] font-bold text-navy">
                  خدمات موردنظر <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => update("service", e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    className={`${fieldBase} appearance-none pl-10 ${
                      errors.service ? fieldErr : fieldOk
                    } ${form.service ? "text-ink" : "text-ink/40"}`}
                  >
                    <option value="">انتخاب نمایید…</option>
                    {bookingServices.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  <Icon
                    name="chevron"
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35"
                  />
                </div>
                {errors.service && (
                  <p className="mt-1.5 text-[11px] text-red-600">{errors.service}</p>
                )}
              </div>

              <label className="mt-4 flex cursor-pointer items-center gap-2 text-[12px] text-ink/60">
                <input
                  type="checkbox"
                  checked={form.save}
                  onChange={(e) => update("save", e.target.checked)}
                  className="h-4 w-4 rounded border-navy/25 accent-[#315c81]"
                />
                ذخیره اطلاعات بیمار
              </label>

              {/* ————— دکمه ثبت ————— */}
              <div className="mt-7">
                <button
                  type="submit"
                  className="group flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-b from-header to-navy text-sm font-extrabold text-white shadow-[0_18px_30px_-18px_rgba(23,43,77,0.9)] ring-1 ring-white/10 transition hover:brightness-110 active:translate-y-[1px]"
                >
                  <Icon name="calendar" className="h-4.5 w-4.5" />
                  ثبت نوبت
                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition-transform group-hover:-translate-x-1"
                  />
                </button>

                <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] leading-5 text-ink/45">
                  <Icon name="shield" className="h-3.5 w-3.5 shrink-0" />
                  اطلاعات شما محرمانه است و تنها برای هماهنگی نوبت استفاده می‌شود.
                </p>
              </div>
            </div>
          </form>
        )}
      </div>

      {/* ————— نظرات کاربران ————— */}
      <div className="container-x mx-auto mt-16 max-w-5xl border-t border-navy/10 pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold text-navy sm:text-xl">نظرات کاربران</h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-4 rounded-2xl border border-navy/10 bg-[#f8fbfd] px-5 py-3">
              <div className="text-center">
                <p className="text-2xl font-extrabold leading-none text-navy">۴٫۲</p>
                <p className="mt-1 text-[10px] text-ink/45">از ۵</p>
              </div>
              <span className="h-9 w-px bg-navy/10" />
              <div>
                <div className="text-[12px] tracking-tight text-amber-500">
                  {"★".repeat(4)}
                  <span className="text-navy/15">★</span>
                </div>
                <p className="mt-1 text-[11px] text-ink/45">میانگین ۱۲ نفر</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollReviews(-1)}
                aria-label="نظرات قبلی"
                className="grid h-10 w-10 place-items-center rounded-full border border-navy/15 text-navy transition hover:border-header hover:bg-cream"
              >
                <Icon name="arrow" className="h-4 w-4 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => scrollReviews(1)}
                aria-label="نظرات بعدی"
                className="grid h-10 w-10 place-items-center rounded-full border border-navy/15 text-navy transition hover:border-header hover:bg-cream"
              >
                <Icon name="arrow" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={reviewsRef}
          className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
        >
          {reviews.map((review) => (
            <article
              key={review.name}
              className="group relative flex w-[86%] shrink-0 snap-start flex-col rounded-2xl border border-navy/10 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-header/25 hover:shadow-[0_24px_45px_-38px_rgba(23,43,77,0.7)] sm:w-[47%] lg:w-[31.5%]"
            >
              <span className="absolute left-4 top-3 font-display text-4xl leading-none text-navy/10">
                ”
              </span>

              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] tracking-tight text-amber-500">
                  {"★".repeat(review.rating)}
                  <span className="text-navy/15">{"★".repeat(5 - review.rating)}</span>
                </span>
                <span className="text-[10px] text-ink/35">{review.date}</span>
              </div>

              <p className="mt-3 flex-1 text-[12px] leading-6 text-ink/65">{review.text}</p>

              <div className="mt-4 flex items-center gap-2.5 border-t border-navy/5 pt-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-cream text-[11px] font-extrabold text-navy">
                  {review.initial}
                </span>
                <div>
                  <p className="text-[12px] font-bold text-navy">{review.name}</p>
                  <p className="text-[10px] text-ink/40">بیمار کلینیک</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
