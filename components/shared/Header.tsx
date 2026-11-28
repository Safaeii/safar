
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
      className={`z-50 w-full border-b backdrop-blur-md transition-colors duration-300 ${
        transparent
          ? "absolute inset-x-0 top-0 border-white/15 bg-black/10"
          : "sticky top-0 border-border bg-surface/95"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl font-bold ${
              transparent
                ? "bg-white/15 text-white"
                : "bg-primary text-white"
            }`}
          >
            S
          </span>

          <span
            className={`text-2xl font-extrabold tracking-tight ${
              transparent ? "text-white" : "text-primary"
            }`}
          >
            Safar
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-accent ${
                transparent ? "text-white/90" : "text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className={`hidden rounded-lg border px-3 py-2 text-sm font-medium transition sm:block ${
              transparent
                ? "border-white/30 text-white hover:bg-white/10"
                : "border-border text-foreground hover:bg-primary-light"
            }`}
          >
            EN
          </button>

          <Link
            href="/login"
            className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            ورود
          </Link>
        </div>
      </div>
    </header>
  );
}
