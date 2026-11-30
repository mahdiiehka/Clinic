import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import PageBanner from "@/components/PageBanner";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "کلینیک دندان‌پزشکی لبخند | دکتر سارا محمدی",
    template: "%s | کلینیک لبخند",
  },
  description:
    "کلینیک دندان‌پزشکی لبخند در تهران؛ ایمپلنت دیجیتال، ارتودنسی، لمینت و کامپوزیت، بلیچینگ و دندان‌پزشکی کودکان. رزرو نوبت آنلاین و مشاوره رایگان.",
  keywords: [
    "دندانپزشکی",
    "کلینیک دندانپزشکی",
    "ایمپلنت دندان",
    "ارتودنسی",
    "لمینت",
    "کامپوزیت",
    "بلیچینگ",
    "تهران",
  ],
  openGraph: {
    title: "کلینیک دندان‌پزشکی لبخند",
    description: "لبخندی که به آن افتخار می‌کنید — رزرو نوبت آنلاین",
    locale: "fa_IR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#315c81",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&family=Cormorant+Garamond:wght@400;500;600&family=Poppins:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cream text-ink antialiased">
        <Header />
        <PageBanner />
        {children}
        <Footer />
      </body>
    </html>
  );
}
