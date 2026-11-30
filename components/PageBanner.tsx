"use client";

import { usePathname } from "next/navigation";

/**
 * بنر ویدیویی بالای صفحات داخلی (به‌جز صفحه اول).
 * ویدیو بی‌صدا و به‌صورت حلقه‌ای پخش می‌شود و یک سایه/گرادیان روی آن قرار دارد.
 */
export default function PageBanner() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <div className="relative h-[220px] w-full overflow-hidden bg-[#041a38] sm:h-[300px] lg:h-[360px]">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/header.mp4"
        poster="/slides/treatment.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      {/* سایه روی ویدیو */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041a38]/85 via-black/25 to-black/45" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/40 to-transparent" />
    </div>
  );
}
