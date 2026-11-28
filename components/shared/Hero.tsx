
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative mx-auto  w-full max-w-7xl overflow-hidden px-5 py-20 md:py-32">

      {/* Background Image */}
      <Image
        src="/images/hero-iran.jpeg"
        alt="طبیعت زیبای ایران"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl text-center text-white">

        <span className="inline-block rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm backdrop-blur-sm">
          ایران را جور دیگری کشف کن
        </span>

        <h1 className="mt-7 text-4xl font-extrabold leading-relaxed md:text-6xl">
          مقصد بعدی تو
          <span className="text-orange-400"> همین‌جاست</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-white/85 md:text-lg">
          از طبیعت بکر تا شهرهای تاریخی؛ مقصدهای تازه پیدا کن
          و ماجراجویی بعدی خودت را بساز.
        </p>

        {/* Search Form */}
        <form
          action="/destinations"
          method="GET"
          className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 rounded-2xl bg-white p-3 shadow-xl sm:flex-row"
        >
          <input
            type="search"
            name="q"
            placeholder="کجا دوست داری سفر کنی؟"
            className="min-w-0 flex-1 rounded-xl px-4 py-3 text-right text-sm text-foreground outline-none placeholder:text-muted"
          />

          <button
            type="submit"
            className="rounded-xl bg-accent px-7 py-3 font-semibold text-white transition hover:bg-accent-hover"
          >
            جستجوی مقصد
          </button>
        </form>

      </div>
    </section>
  );
}
