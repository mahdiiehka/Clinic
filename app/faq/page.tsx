import type { Metadata } from "next";
import Faq from "@/components/Faq";

export const metadata: Metadata = { title: "سوالات متداول" };

export default function FaqPage() {
  return (
    <main>
      <Faq />
    </main>
  );
}
