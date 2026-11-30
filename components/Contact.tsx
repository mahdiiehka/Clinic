import Reveal from "./Reveal";
import { Icon } from "./Icons";
import { site } from "@/lib/site";

const contactRows = [
  {
    icon: "pin" as const,
    title: "نشانی کلینیک",
    value: site.address,
    action: { label: "مسیریابی روی نقشه", href: site.mapsLink, external: true },
  },
  {
    icon: "phone" as const,
    title: "تلفن پذیرش",
    value: site.phone,
    action: { label: "تماس فوری", href: `tel:${site.phoneRaw}`, external: false },
    ltr: true,
  },
  {
    icon: "calendar" as const,
    title: "ساعات کاری",
    value: "شنبه تا چهارشنبه ۹ تا ۲۰ — پنجشنبه ۹ تا ۱۵",
    action: { label: "رزرو نوبت آنلاین", href: "/booking", external: false },
  },
];

const highlights = [
  { icon: "clock" as const, label: "پاسخگویی سریع" },
  { icon: "shield" as const, label: "پارکینگ اختصاصی" },
  { icon: "pin" as const, label: "دسترسی آسان" },
];

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-white pb-20 pt-24 sm:pb-24 sm:pt-28">
      <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-sky/20 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-sage/30 blur-3xl" />

      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-14">
          {/* ————— اطلاعات تماس ————— */}
          <div>
            <h1 className="text-3xl font-extrabold leading-snug tracking-tight text-navy sm:text-4xl">
              ارتباط با ما
            </h1>

            <div className="mt-5 flex flex-wrap gap-2">
              {highlights.map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-navy/10 bg-white px-3 py-1.5 text-[10px] font-semibold text-ink/60"
                >
                  <Icon name={item.icon} className="h-3.5 w-3.5 text-accent-deep" />
                  {item.label}
                </span>
              ))}
            </div>

            <ul className="mt-8 space-y-3">
              {contactRows.map((row, i) => (
                <Reveal key={row.title} delay={i * 70}>
                  <li className="group flex items-start gap-4 rounded-2xl border border-navy/10 bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-header/25 hover:shadow-[0_20px_40px_-34px_rgba(23,43,77,0.6)]">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cream text-navy transition group-hover:bg-header group-hover:text-white">
                      <Icon name={row.icon} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold text-ink/45">{row.title}</p>
                      <p
                        className="mt-1 text-[13px] font-semibold leading-6 text-navy"
                        dir={row.ltr ? "ltr" : undefined}
                      >
                        {row.value}
                      </p>
                      <a
                        href={row.action.href}
                        target={row.action.external ? "_blank" : undefined}
                        rel={row.action.external ? "noopener noreferrer" : undefined}
                        className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-header transition hover:gap-2"
                      >
                        {row.action.label}
                        <Icon name="arrow" className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>

            {/* شبکه‌های اجتماعی */}
            <div className="mt-5 flex flex-wrap items-center gap-2 rounded-2xl border border-navy/10 bg-white p-3">
              <span className="px-1 text-[11px] font-bold text-ink/45">ما را دنبال کنید</span>
              {[
                { icon: "instagram" as const, href: site.instagram, label: "اینستاگرام" },
                { icon: "telegram" as const, href: site.telegram, label: "تلگرام" },
                {
                  icon: "whatsapp" as const,
                  href: `https://wa.me/${site.whatsapp}`,
                  label: "واتس‌اپ",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid h-9 w-9 place-items-center rounded-lg bg-cream text-navy transition hover:bg-header hover:text-white"
                >
                  <Icon name={social.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-l from-header to-navy p-5 text-white">
              <div>
                <p className="text-sm font-extrabold">نوبت خود را آنلاین رزرو کنید</p>
                <p className="mt-1 text-[11px] text-white/65">
                  تأیید نوبت تا یک ساعت کاری
                </p>
              </div>
              <a
                href="/booking"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-navy transition hover:bg-accent"
              >
                <Icon name="calendar" className="h-4 w-4" />
                رزرو نوبت
              </a>
            </div>
          </div>

          {/* ————— نقشه و ساعات ————— */}
          <div className="space-y-4">
            <Reveal>
              <div className="relative overflow-hidden rounded-[1.75rem] border border-navy/10 bg-cream shadow-[0_30px_60px_-45px_rgba(23,43,77,0.6)]">
                <iframe
                  title="نقشه موقعیت کلینیک"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=51.3955%2C35.7335%2C51.4255%2C35.7545&layer=mapnik&marker=35.7442%2C51.4105"
                  className="h-[360px] w-full border-0 sm:h-[430px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <div className="pointer-events-none absolute inset-x-3 bottom-3 rounded-2xl border border-white/50 bg-white/95 p-4 shadow-[0_20px_40px_-30px_rgba(23,43,77,0.8)] backdrop-blur">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[13px] font-extrabold text-navy">{site.brandFull}</p>
                      <p className="mt-1 text-[11px] text-ink/55">{site.addressShort}</p>
                    </div>
                    <span className="rounded-full bg-accent/30 px-2.5 py-1 text-[10px] font-bold text-navy">
                      پارکینگ اختصاصی
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
