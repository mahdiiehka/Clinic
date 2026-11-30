import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-[#0b1b33]">
      <div className="container-x py-5 text-center">
        <p className="text-[11px] text-white/45">
          © ۱۴۰۵ کلینیک دندان‌پزشکی {site.brand} — تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
