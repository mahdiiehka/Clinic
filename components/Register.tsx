"use client";

import { useState } from "react";
import { Icon } from "./Icons";

const fieldBase =
  "h-12 w-full rounded-xl border bg-white px-4 text-sm text-ink outline-none transition placeholder:text-ink/30 focus:ring-4";
const fieldOk = "border-navy/15 focus:border-header focus:ring-header/10";
const fieldErr = "border-red-300 bg-red-50/40 focus:border-red-400 focus:ring-red-100";

const faDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
const toEn = (value: string) =>
  value
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));

export default function Register() {
  const [form, setForm] = useState({ name: "", phone: "", password: "", accept: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const update = (field: keyof typeof form, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 3) next.name = "لطفاً نام و نام خانوادگی خود را وارد نمایید.";
    if (!/^09\d{9}$/.test(toEn(form.phone).replace(/\D/g, "")))
      next.phone = "شماره همراه معتبر نیست؛ نمونه: ۰۹۱۲۱۲۳۴۵۶۷.";
    if (form.password.length < 6) next.password = "رمز عبور باید حداقل ۶ کاراکتر باشد.";
    if (!form.accept) next.accept = "برای ادامه، پذیرش قوانین الزامی است.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    try {
      localStorage.setItem(
        "labkhand-user",
        JSON.stringify({ name: form.name.trim(), phone: toEn(form.phone), createdAt: new Date().toISOString() }),
      );
    } catch {
      /* ذخیره محلی اختیاری است */
    }
    setDone(true);
  };

  if (done) {
    return (
      <main className="bg-white pb-24 pt-28">
        <div className="container-x mx-auto max-w-md text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
            <Icon name="check" className="h-8 w-8" strokeWidth={2.4} />
          </div>
          <h1 className="mt-5 text-xl font-extrabold text-navy">حساب کاربری شما ایجاد شد</h1>
          <p className="mt-3 text-sm leading-7 text-ink/60">
            {form.name.trim()} گرامی، اکنون می‌توانید نوبت‌های خود را به‌صورت آنلاین ثبت و پیگیری
            کنید.
          </p>
          <div className="mt-7 grid gap-2 sm:grid-cols-2">
            <a
              href="/booking"
              className="rounded-xl bg-gradient-to-b from-header to-navy px-4 py-3 text-sm font-bold text-white"
            >
              رزرو نوبت
            </a>
            <a
              href="/"
              className="rounded-xl border border-navy/15 px-4 py-3 text-sm font-bold text-navy"
            >
              بازگشت به صفحه اصلی
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-white pb-24 pt-28">
      <div className="container-x mx-auto max-w-md">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-4 py-1.5 text-[11px] font-bold text-navy">
            <Icon name="users" className="h-3.5 w-3.5 text-accent-deep" />
            پنل بیماران
          </span>
          <h1 className="mt-4 text-2xl font-extrabold text-navy">ایجاد کاربری</h1>
          <p className="mt-2 text-[13px] leading-6 text-ink/55">
            با ثبت‌نام، امکان رزرو و پیگیری نوبت‌ها برای شما فراهم می‌شود.
          </p>
        </div>

        <form onSubmit={onSubmit} noValidate className="mt-8">
          <div>
            <label htmlFor="name" className="mb-2 block text-[12px] font-bold text-navy">
              نام و نام خانوادگی <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="مثال: سارا محمدی"
              aria-invalid={Boolean(errors.name)}
              className={`${fieldBase} ${errors.name ? fieldErr : fieldOk}`}
            />
            {errors.name && <p className="mt-1.5 text-[11px] text-red-600">{errors.name}</p>}
          </div>

          <div className="mt-4">
            <label htmlFor="phone" className="mb-2 block text-[12px] font-bold text-navy">
              شماره همراه <span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              inputMode="tel"
              dir="ltr"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="0912 123 4567"
              aria-invalid={Boolean(errors.phone)}
              className={`${fieldBase} text-left ${errors.phone ? fieldErr : fieldOk}`}
            />
            {errors.phone && <p className="mt-1.5 text-[11px] text-red-600">{errors.phone}</p>}
          </div>

          <div className="mt-4">
            <label htmlFor="password" className="mb-2 block text-[12px] font-bold text-navy">
              رمز عبور <span className="text-red-500">*</span>
            </label>
            <input
              id="password"
              type="password"
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              placeholder="حداقل ۶ کاراکتر"
              aria-invalid={Boolean(errors.password)}
              className={`${fieldBase} ${errors.password ? fieldErr : fieldOk}`}
            />
            {errors.password && (
              <p className="mt-1.5 text-[11px] text-red-600">{errors.password}</p>
            )}
          </div>

          <label className="mt-4 flex cursor-pointer items-start gap-2 text-[12px] leading-6 text-ink/60">
            <input
              type="checkbox"
              checked={form.accept}
              onChange={(e) => update("accept", e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-navy/25 accent-[#315c81]"
            />
            قوانین و سیاست حفظ حریم خصوصی کلینیک را می‌پذیرم.
          </label>
          {errors.accept && <p className="mt-1 text-[11px] text-red-600">{errors.accept}</p>}

          <button
            type="submit"
            className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-header to-navy text-sm font-extrabold text-white shadow-[0_18px_30px_-18px_rgba(23,43,77,0.9)] transition hover:brightness-110 active:translate-y-[1px]"
          >
            ایجاد حساب
          </button>

          <p className="mt-4 text-center text-[12px] text-ink/50">
            قبلاً ثبت‌نام کرده‌اید؟{" "}
            <a href="/booking" className="font-bold text-header hover:underline">
              رزرو نوبت
            </a>
          </p>
        </form>
      </div>
    </main>
  );
}
