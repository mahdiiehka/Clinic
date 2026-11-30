import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = { title: "درباره کلینیک" };

export default function AboutPage() {
  return (
    <main>
      <About />
    </main>
  );
}
