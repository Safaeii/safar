
import Link from "next/link";

const footerLinks = [
  { title: "صفحه اصلی", href: "/" },
  { title: "مقصدها", href: "/destinations" },
  { title: "جاذبه‌ها", href: "/attractions" },
  { title: "درباره ما", href: "/about" },
];

export default function Footer() {
  return (
    <footer
      dir="rtl"
      className="border-t border-white/10 bg-[#0B211C] px-5 pt-16 text-white md:px-10"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-12 pb-14 md:grid-cols-3">

          {/* Brand */}
          <div>
            <Link href="/" className="text-3xl font-black">
              سفر<span className="text-[#F28C38]">.</span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-9 text-white/50">
              ایران را کشف کن؛ از جاذبه‌های تاریخی تا طبیعت
              شگفت‌انگیز. مقصد بعدی تو فقط یک کلیک فاصله دارد.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-base font-bold">دسترسی سریع</h3>

            <ul className="mt-6 space-y-4">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 transition hover:text-[#F28C38]"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-bold">همراه سفر باش</h3>

            <p className="mt-6 text-sm leading-8 text-white/50">
              برای کشف مقصدهای تازه و آشنایی با زیبایی‌های
              ایران، همراه ما باش.
            </p>

            <Link
              href="/destinations"
              className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#F28C38] px-6 py-3 text-sm font-bold transition hover:bg-[#ff9b4d]"
            >
              شروع ماجراجویی
              <span>←</span>
            </Link>
          </div>

        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-center md:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} سفر | تمام حقوق محفوظ است.
          </p>

          <p className="text-xs text-white/40">
            ساخته شده برای عاشقان سفر و کشف ایران ✦
          </p>
        </div>

      </div>
    </footer>
  );
}
