import Reveal from "./Reveal";
import { Icon } from "./Icons";
import { doctors } from "@/lib/site";

/**
 * صفحه‌ی «دندان‌پزشک‌ها» — هر پزشک در یک ردیف، عکس دندان‌شکل + توضیحات کنارش.
 */
export default function Doctors() {
  return (
    <section id="doctors" className="bg-white pb-20 pt-24 sm:pb-24 sm:pt-28">
      <div className="container-x">
        {/* عنوان */}
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
            دندان‌پزشک‌های کلینیک
          </h1>
        </div>

        <div className="mt-14 space-y-8 sm:space-y-10">
          {doctors.map((doctor, index) => {
            const reversed = index % 2 === 1;
            return (
              <Reveal key={`${doctor.photo}-${index}`} delay={index * 60}>
                <article className="group grid items-center gap-6 overflow-hidden rounded-[2rem] border border-navy/10 bg-white p-5 transition duration-300 hover:border-header/25 hover:shadow-[0_35px_70px_-55px_rgba(23,43,77,0.6)] sm:p-7 lg:grid-cols-[0.62fr_1.38fr] lg:gap-12 lg:p-9">
                  {/* عکس */}
                  <div
                    className={`relative mx-auto w-full max-w-[250px] lg:max-w-[300px] ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    {doctor.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={doctor.photo}
                        alt={doctor.name}
                        loading="lazy"
                        className="relative h-auto w-full object-contain transition duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="grid aspect-[4/5] place-items-center rounded-[1.5rem] bg-cream text-ink/35">
                        جای عکس پزشک
                      </div>
                    )}
                  </div>

                  {/* توضیحات */}
                  <div className={reversed ? "lg:order-1" : ""}>
                    <p className="font-latin text-[9px] uppercase tracking-[0.45em] text-ink/35">
                      Doctor
                    </p>
                    <h2 className="mt-2 text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
                      {doctor.name}
                    </h2>
                    <p className="mt-1 text-[12px] font-semibold text-accent-deep">{doctor.role}</p>

                    <div className="mt-3 h-px w-14 bg-navy/10" />

                    <p className="mt-4 max-w-lg text-[12.5px] leading-7 text-ink/65 sm:text-[13px] sm:leading-8">
                      {doctor.bio}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-2">
                      <a
                        href="/booking"
                        className="inline-flex items-center gap-2 rounded-full bg-header px-5 py-2.5 text-[12px] font-bold text-white transition hover:bg-navy"
                      >
                        <Icon name="calendar" className="h-4 w-4" />
                        رزرو نوبت با این پزشک
                      </a>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-navy/10 bg-cream/60 px-3 py-2 text-[10px] font-semibold text-ink/50">
                        <Icon name="shield" className="h-3.5 w-3.5 text-accent-deep" />
                        دارای مجوز رسمی
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
