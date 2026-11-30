import type { Metadata } from "next";
import Booking from "@/components/Booking";

export const metadata: Metadata = { title: "رزرو نوبت" };

export default function BookingPage() {
  return (
    <main>
      <Booking />
    </main>
  );
}
