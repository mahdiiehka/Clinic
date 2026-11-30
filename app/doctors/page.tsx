import type { Metadata } from "next";
import Doctors from "@/components/Doctors";

export const metadata: Metadata = { title: "دندان‌پزشک‌ها" };

export default function DoctorsPage() {
  return (
    <main>
      <Doctors />
    </main>
  );
}
