import type { Metadata } from "next";
import Register from "@/components/Register";

export const metadata: Metadata = { title: "ایجاد کاربری" };

export default function RegisterPage() {
  return <Register />;
}
