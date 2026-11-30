
export default function AttractionsHero() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] px-6 py-20 text-center shadow-2xl backdrop-blur-2xl sm:px-12 md:py-28">

      <span className="text-xs font-bold tracking-[0.3em] text-orange-300">
        SAFAR EXPERIENCES
      </span>

      <h1 className="mt-5 text-3xl font-extrabold leading-relaxed text-white sm:text-4xl md:text-5xl">
        ماجراجویی بعدی تو
        <span className="block text-[#F28C38]">
          از اینجا شروع می‌شه!
        </span>
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/60 sm:text-base">
        از جاذبه‌های تاریخی تا طبیعت شگفت‌انگیز ایران،
        مقصدهای جدید رو کشف کن و تجربه‌ای متفاوت بساز.
      </p>

      <button
        type="button"
        className="mt-9 rounded-xl bg-[#F28C38] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-orange-900/20 transition duration-300 hover:-translate-y-1 hover:bg-[#DE7624]"
      >
        کشف جاذبه‌ها
      </button>

    </section>
  );
}
