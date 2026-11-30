
import Link from "next/link";

export default function AttractionsHero() {
  return (
    <section className="bg-[#102D27] px-5 pb-16 md:px-10">

      {/* Large Background Image */}
      <div className="relative mx-auto h-[430px] max-w-7xl overflow-hidden rounded-[2rem] md:h-[580px]">

        <img
          src="/images/iran-line-art.png"
          alt="جاذبه‌های گردشگری ایران"
          className="h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#102D27]/30 to-transparent" />

      </div>

      {/* Wide Glass Content - Under Image */}
      <div className="relative z-10 mx-auto -mt-1 max-w-7xl">

        <div
          dir="rtl"
          className="flex flex-col items-center justify-between gap-7 rounded-b-3xl rounded-t-xl border border-white/15 bg-white/[0.06] px-6 py-8 text-center shadow-xl backdrop-blur-xl md:flex-row md:px-12 md:py-9 md:text-right"
        >

          {/* Text */}
          <div className="max-w-3xl">
            <span className="text-xs font-semibold text-[#F28C38]">
              سفر به قلب ایران
            </span>

            <h1 className="mt-3 text-2xl font-black leading-relaxed text-white md:text-3xl">
              ماجراجویی بعدی تو از اینجا شروع می‌شه!
            </h1>

            <p className="mt-3 text-sm leading-8 text-white/65 md:text-base">
              از جاذبه‌های تاریخی تا طبیعت شگفت‌انگیز ایران،
              مقصدهای جدید رو کشف کن و تجربه‌ای متفاوت بساز.
            </p>
          </div>

          {/* Button */}
          <Link
            href="#attractions-list"
            className="group flex shrink-0 items-center gap-3 rounded-full bg-[#F28C38] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#F28C38]/20 transition hover:-translate-y-1 hover:bg-[#ff9b4d]"
          >
            کشف جاذبه‌ها
            <span className="transition-transform group-hover:-translate-x-2">
              ←
            </span>
          </Link>

        </div>
      </div>

    </section>
  );
}
