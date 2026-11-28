
import Link from "next/link";

export default function RegisterPage() {
  return (
    <main dir="rtl" className="flex min-h-screen items-center justify-center bg-[#102D27] px-5 py-12">
      <div className="w-full max-w-md rounded-[2rem] border border-white/15 bg-white/[0.07] p-8 shadow-2xl backdrop-blur-2xl">

        <Link href="/" className="mb-8 flex justify-center text-3xl font-black text-white">
          <span className="text-[#F28C38]">afar</span>S
        </Link>

        <div className="mb-8 text-center">
          <span className="text-xs font-bold tracking-widest text-[#F28C38]">
            JOIN SAFAR
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-white">
            ساخت حساب کاربری
          </h1>
          <p className="mt-3 text-sm text-white/55">
            به جمع ماجراجویان سفر بپیوند!
          </p>
        </div>

        <form className="space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm text-white/80">
              نام و نام خانوادگی
            </label>
            <input
              id="name"
              type="text"
              required
              placeholder="نام خود را وارد کنید"
              className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#F28C38]"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-white/80">
              ایمیل
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="example@email.com"
              className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-4 text-left text-sm text-white outline-none placeholder:text-white/30 focus:border-[#F28C38]"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm text-white/80">
              رمز عبور
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={8}
              placeholder="حداقل ۸ کاراکتر"
              className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#F28C38]"
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="mb-2 block text-sm text-white/80">
              تکرار رمز عبور
            </label>
            <input
              id="confirmPassword"
              type="password"
              required
              minLength={8}
              placeholder="رمز عبور را دوباره وارد کنید"
              className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#F28C38]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#F28C38] py-4 font-bold text-white transition hover:bg-[#DE7624]"
          >
            ساخت حساب کاربری
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-white/55">
          قبلاً ثبت‌نام کردی؟
          <Link href="/login" className="mr-2 font-bold text-[#F28C38]">
            وارد شو
          </Link>
        </p>
      </div>
    </main>
  );
}
