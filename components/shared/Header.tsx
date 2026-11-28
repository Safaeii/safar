
import Link from "next/link";

interface HeaderProps {
  transparent?: boolean;
}

const navigation = [
  { label: "صفحه اصلی", href: "/" },
  { label: "مقصدها", href: "/destinations" },
  { label: "جاذبه‌ها", href: "/attractions" },
  { label: "درباره ما", href: "/about" },
];

export default function Header({
  transparent = false,
}: HeaderProps) {
  return (
    <header
      className={`z-50 w-full transition-all duration-300 ${
        transparent
          ? "absolute inset-x-0 top-0 px-5 pt-4"
          : "sticky top-0 px-5 pt-4"
      }`}
    >
      <div
        className={`mx-auto flex h-20 max-w-7xl items-center justify-between rounded-2xl border px-5 shadow-xl backdrop-blur-2xl transition-all duration-300 lg:px-8 ${
          transparent
            ? "border-white/25 bg-white/10"
            : "border-white/10 bg-[#174C3C]/60"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl font-bold ${
              transparent
                ? "bg-white text-primary"
                : "border border-white/20 bg-white/10 text-white"
            }`}
          >
            S
          </span>

          <span className="text-2xl font-extrabold tracking-tight text-white">
            Safar
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/85 transition-colors hover:text-orange-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="hidden rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm font-medium text-white backdrop-blur transition hover:bg-white/15 md:block"
          >
            EN
          </button>

          <Link
            href="/login"
            className="rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-accent-hover"
          >
            ورود
          </Link>
        </div>
      </div>
    </header>
  );
}
