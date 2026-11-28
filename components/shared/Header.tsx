
import Link from "next/link";

const navigation = [
  { label: "صفحه اصلی", href: "/" },
  { label: "مقصدها", href: "/destinations" },
  { label: "جاذبه‌ها", href: "/attractions" },
  { label: "درباره ما", href: "/about" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-xl font-bold text-white">
            S
          </span>

          <span className="text-2xl font-extrabold tracking-tight text-primary">
            Safar
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="hidden rounded-lg border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary-light sm:block"
          >
            EN
          </button>

          <Link
            href="/login"
            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            ورود
          </Link>
        </div>

      </div>
    </header>
  );
}
