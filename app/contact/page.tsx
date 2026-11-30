import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = { title: "تماس با ما" };

export default function ContactPage() {
  return (
    <main>
      <Contact />
    </main>
  );
}
