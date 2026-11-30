import type { Metadata } from "next";
import Services from "@/components/Services";

export const metadata: Metadata = { title: "خدمات" };

export default function ServicesPage() {
  return (
    <main>
      <Services />
    </main>
  );
}
