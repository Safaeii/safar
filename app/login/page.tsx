
"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("لطفاً ایمیل و رمز عبور را وارد کن.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("فرمت ایمیل معتبر نیست.");
      return;
    }

    if (password.length < 8) {
      setError("رمز عبور باید حداقل ۸ کاراکتر باشد.");
      return;
    }

    // Authentication will be connected in the next step.
    console.log({ email, password, remember });
  }

  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#102D27] px-5 py-16"
    >
      <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#F28C38]/10 blur-[100px]" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-emerald-400/10 blur-[100px]" />

      <div className="relative z-10 w-full max-w-md rounded-[2rem] border border-white/15 bg-white/[0.07] p-7 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:p-10">
        <Link href="/" className="mb-10 flex items-center justify-center gap-">
          <span className="text-[#F28C38] font-bold text-3xl">
            afar
          </span>
          <span className="text-3xl font-extrabold text-white">S</span>
        </Link>

        <div className="mb-8 text-center">
          <span className="text-xs font-bold tracking-[0.25em] text-[#F28C38]">
            WELCOME BACK
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-white">
            خوش برگشتی!
          </h1>
          <p className="mt-3 text-sm leading-7 text-white/55">
            برای ادامه ماجراجویی وارد حساب کاربری خودت شو.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-white/80">
              ایمیل
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="example@email.com"
              className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-4 text-left text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#F28C38]/70 focus:bg-white/10"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-semibold text-white/80">
              رمز عبور
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="رمز عبور خود را وارد کنید"
              className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#F28C38]/70 focus:bg-white/10"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-white/60">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="h-4 w-4 accent-[#F28C38]"
              />
              مرا به خاطر بسپار
            </label>

            <Link href="/forgot-password" className="text-xs text-[#F28C38] hover:text-orange-300">
              فراموشی رمز؟
            </Link>
          </div>

          {error && (
            <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#F28C38] py-4 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#DE7624]"
          >
            ورود به حساب کاربری
          </button>
        </form>

        <div className="mt-8 border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-white/55">
            هنوز حساب کاربری نداری؟
            <Link href="/register" className="mr-2 font-bold text-[#F28C38] hover:text-orange-300">
              ثبت‌نام کن
            </Link>
          </p>
        </div>

        <Link href="/" className="mt-6 block text-center text-xs text-white/40 hover:text-white">
          بازگشت به صفحه اصلی
        </Link>
      </div>
    </main>
  );
}
