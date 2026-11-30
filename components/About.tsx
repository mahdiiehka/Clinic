import { Icon } from "./Icons";

/**
 * «درباره ما» — بنر آبی + بخش «چرا کلینیک لبخند؟»
 * کارت‌ها با تصویر دندان براق و متن داخل تاج دندان.
 */

const reasons = [
  { icon: "sparkle" as const, text: "استفاده از پیشرفته‌ترین تجهیزات و روش‌های درمانی" },
  { icon: "heart" as const, text: "محیطی آرام و حرفه‌ای" },
  { icon: "calendar" as const, text: "برنامه‌ریزی دقیق درمانی متناسب با نیاز شما" },
  { icon: "users" as const, text: "تیم پزشکان متخصص و متعهد" },
];

export default function About() {
  return (
    <section id="about" className="bg-white pb-20 pt-24 sm:pb-24 sm:pt-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#305778] shadow-[0_40px_90px_-60px_rgba(24,49,74,0.9)] lg:h-[560px]">
          {/* تصویر بنر */}
          <div aria-hidden className="absolute inset-y-0 right-0 w-full sm:w-[62%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/about-banner.jpg" alt="" className="h-full w-full object-cover object-right" />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#305778]/35 to-[#305778] sm:via-[#305778]/25 sm:to-[#305778]" />
            <div className="absolute inset-0 bg-[#305778]/55 sm:bg-transparent" />
          </div>

          {/* متن */}
          <div className="relative z-10 mr-auto max-w-[620px] px-6 py-8 sm:px-10 sm:py-10 lg:py-11">
            <p className="font-latin text-[9px] uppercase tracking-[0.45em] text-white/50 sm:text-[10px]">
              About us
            </p>

            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              درباره ما
            </h1>

            <div className="mt-3 h-px w-16 bg-gradient-to-l from-transparent via-white/30 to-transparent" />

            <div className="mt-4 space-y-2.5 text-[11px] leading-[1.95] text-white/85 sm:text-[12px] sm:leading-[2]">
              <p>
                کلینیک دندان‌پزشکی ما با هدف ارائه خدمات جامع و تخصصی در زمینه سلامت دهان و دندان
                فعالیت می‌کند.
              </p>
              <p>
                رویکرد اصلی مجموعه، ارائه خدمات درمانی بر اساس ارزیابی دقیق شرایط هر بیمار، تشخیص
                اصولی و انتخاب مناسب‌ترین روش درمانی است.
              </p>

              <p className="pt-0.5 font-bold text-white">
                ما با تأکید بر سه اصل اساسی فعالیت می‌کنیم:
              </p>

              <ul className="space-y-1.5">
                {[
                  {
                    title: "دانش و تخصص",
                    text: "استفاده از دانش علمی و روش‌های درمانی به‌روز دندان‌پزشکی.",
                  },
                  {
                    title: "دقت و کیفیت",
                    text: "توجه به جزئیات در مراحل تشخیص، درمان و مراقبت‌های پس از درمان.",
                  },
                  {
                    title: "احترام به بیمار",
                    text: "فراهم‌کردن محیطی حرفه‌ای، آرام و پاسخگو به نیازهای مراجعین.",
                  },
                ].map((item) => (
                  <li key={item.title} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>
                      <span className="font-bold text-white">{item.title}: </span>
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="pt-0.5">
                هدف ما ایجاد تجربه‌ای مطمئن از خدمات دندان‌پزشکی و همراهی با بیماران در مسیر حفظ
                سلامت و زیبایی لبخند است.
              </p>
            </div>
          </div>
        </div>

        {/* چرا کلینیک لبخند؟ */}
        <div className="mt-16">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              چرا کلینیک لبخند؟
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason) => (
              <div
                key={reason.text}
                className="group mx-auto w-full max-w-[240px] transition duration-300 hover:-translate-y-1.5"
              >
                <div className="relative aspect-[1228/1281] w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/tooth.png"
                    alt=""
                    className="h-full w-full object-contain [filter:drop-shadow(0_14px_18px_rgba(15,23,42,0.12))]"
                  />

                  <div className="absolute inset-x-0 top-[19%] flex flex-col items-center px-6 text-center">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-accent/20 text-navy ring-1 ring-white/60 backdrop-blur-sm transition group-hover:bg-header group-hover:text-white">
                      <Icon name={reason.icon} className="h-3.5 w-3.5" />
                    </span>
                    <p className="mt-2 max-w-[142px] text-[10px] font-bold leading-[1.7] text-navy sm:text-[10.5px] sm:leading-[1.75]">
                      {reason.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
