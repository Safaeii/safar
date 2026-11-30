
"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X,  } from "lucide-react";

interface HeaderProps {
  transparent?: boolean;
}

const navigation = [
  { label: "صفحه اصلی", href: "/" },
  { label: "مقصدها", href: "/destinations" },
  { label: "جاذبه‌ها", href: "/attractions" },
  { label: "درباره ما", href: "/about" },
];

export default function Header({ transparent = false }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className={`z-50 w-full transition-all duration-300 ${
        transparent
          ? "absolute inset-x-0 top-0 px-3 pt-3 sm:px-5 sm:pt-4"
          : "sticky top-0 px-3 pt-3 sm:px-5 sm:pt-4"
      }`}
    >
      <div
        className={`relative mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border px-4 shadow-xl backdrop-blur-2xl sm:h-20 sm:px-5 lg:px-8 ${
          transparent
            ? "border-white/25 bg-white/10"
            : "border-white/10 bg-[#174C3C]/60"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-xl font-bold text-primary sm:h-10 sm:w-10">
            S
          </span>
          <span className="text-xl font-extrabold text-white sm:text-2xl">
            Safar
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/85 transition hover:text-orange-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
   

          <Link
            href="/login"
            className="rounded-xl bg-accent px-4 py-2.5 text-xs font-bold text-white transition hover:bg-accent-hover sm:px-5 sm:text-sm"
          >
            ورود
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition hover:bg-white/20 md:hidden"
          >
            {isOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="absolute inset-x-0 top-[calc(100%+10px)] flex flex-col gap-2 rounded-2xl border border-white/15 bg-[#174C3C]/95 p-3 shadow-2xl backdrop-blur-2xl md:hidden">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-orange-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}









