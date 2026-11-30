import type { Metadata } from "next";
import BeforeAfter from "@/components/BeforeAfter";

export const metadata: Metadata = { title: "قبل و بعد" };

export default function ResultsPage() {
  return (
    <main>
      <BeforeAfter />
    </main>
  );
}
