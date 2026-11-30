
import Link from "next/link";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
const features = [
  {
    number: "01",
    title: "کشف مقصدهای جدید",
    description:
      "با جاذبه‌های گردشگری شهرهای مختلف ایران آشنا شو و مقصد بعدی سفرت رو پیدا کن.",
  },
  {
    number: "02",
    title: "اطلاعات کاربردی",
    description:
      "اطلاعات و جزئیات جاذبه‌ها رو یک‌جا ببین و برای ماجراجویی بعدی آماده شو.",
  },
  {
    number: "03",
    title: "تجربه‌ای ساده",
    description:
      "بدون پیچیدگی میان مقصدها بگرد، جستجو کن و مکان‌های موردعلاقه‌ات رو پیدا کن.",
  },
];

export default function AboutPage() {
  return (
    <main dir="rtl" className="min-h-screen overflow-hidden bg-[#102D27]">
      <Header />

      {/* Introduction */}
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-20 md:px-10">
        <span className="text-sm font-semibold text-[#F28C38]">
          درباره ما
        </span>

        <h1 className="mt-5 text-3xl font-black leading-relaxed text-white md:text-5xl">
          درباره <span className="text-[#F28C38]">سفر</span>
        </h1>

        <p className="mt-6 max-w-3xl text-sm leading-9 text-white/60 md:text-base">
          سفر فضایی برای کشف زیبایی‌ها، شناخت فرهنگ‌ها و ساختن
          تجربه‌های تازه است. ما اینجا هستیم تا پیدا کردن مقصد
          بعدی‌ات ساده‌تر و لذت‌بخش‌تر باشد.
        </p>
      </section>

      {/* Our Story */}
      <section className="mx-auto max-w-6xl px-5 pb-24 md:px-10">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-sm font-semibold text-[#F28C38]">
              داستان ما
            </span>

            <h2 className="mt-4 text-2xl font-black leading-relaxed text-white md:text-3xl">
              هر مقصد، شروع یک داستان تازه است.
            </h2>

            <p className="mt-5 text-sm leading-9 text-white/60">
              سفر با یک ایده ساده شکل گرفت؛ اینکه کشف مکان‌های
              دیدنی ایران برای همه آسان‌تر باشد. ما تلاش می‌کنیم
              اطلاعات جاذبه‌های گردشگری را در فضایی ساده و
              کاربردی در اختیار علاقه‌مندان به سفر قرار دهیم.
            </p>

            <p className="mt-4 text-sm leading-9 text-white/60">
              از بناهای تاریخی گرفته تا طبیعت شگفت‌انگیز،
              هر گوشه از ایران داستانی برای گفتن دارد.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05] p-9 md:p-14">
            <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#F28C38]/10 blur-3xl" />

            <span className="relative text-5xl text-[#F28C38]">
              ✦
            </span>

            <h3 className="relative mt-8 text-2xl font-black leading-relaxed text-white">
              ایران را جور دیگری کشف کن.
            </h3>

            <p className="relative mt-5 text-sm leading-8 text-white/50">
              مقصدهای تازه، تجربه‌های متفاوت و داستان‌هایی که
              هنوز منتظر کشف شدن هستند.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="border-y border-white/10 bg-white/[0.025]">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-10">
          <span className="text-sm font-semibold text-[#F28C38]">
            هدف ما
          </span>

          <h2 className="mt-4 max-w-2xl text-2xl font-black leading-relaxed text-white md:text-3xl">
            کمک به کشف زیبایی‌هایی که شاید هنوز نمی‌شناسی.
          </h2>

          <p className="mt-6 max-w-3xl text-sm leading-9 text-white/60">
            هدف ما ساخت فضایی برای معرفی جاذبه‌های گردشگری ایران
            است؛ جایی که بتوانی با مکان‌های جدید آشنا شوی،
            اطلاعات موردنیازت را پیدا کنی و برای سفرهای آینده
            ایده بگیری.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-5 py-24 md:px-10">
        <div className="mb-12">
          <span className="text-sm font-semibold text-[#F28C38]">
            امکانات سفر
          </span>

          <h2 className="mt-4 text-2xl font-black text-white md:text-3xl">
            چرا سفر؟
          </h2>

          <p className="mt-4 text-sm leading-8 text-white/50">
            همه‌چیز برای شروع یک ماجراجویی تازه فراهم شده است.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="group rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#F28C38]/40 hover:bg-white/[0.07]"
            >
              <span className="text-sm font-bold text-[#F28C38]">
                {feature.number}
              </span>

              <h3 className="mt-7 text-lg font-bold text-white">
                {feature.title}
              </h3>

              <p className="mt-4 text-sm leading-8 text-white/50">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-24 md:px-10">
        <div className="flex flex-col items-start justify-between gap-7 rounded-[2rem] border border-white/10 bg-white/[0.05] p-8 md:flex-row md:items-center md:p-12">
          <div>
            <h2 className="text-2xl font-black text-white">
              آماده کشف ایران هستی؟
            </h2>

            <p className="mt-4 text-sm leading-8 text-white/50">
              مقصد بعدی خودت رو پیدا کن و ماجراجویی تازه‌ای رو شروع کن.
            </p>
          </div>

          <Link
            href="/destinations"
            className="shrink-0 rounded-full bg-[#F28C38] px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#ff9b4d]"
          >
            مشاهده مقصدها
          </Link>
        </div>
      </section>
      <Footer/>
    </main>
  );
}
