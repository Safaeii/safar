
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides } from "./hero.data";

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const slide = heroSlides[currentSlide];

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#102D27] text-white">

      {/* Background Slides */}
      {heroSlides.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentSlide === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={item.image}
            alt={item.location}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ))}

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-[#102D27]/30" />
      <div className="absolute inset-0 bg-gradient-to-l from-[#102D27]/90 via-[#102D27]/65 to-[#102D27]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#102D27]/80 via-transparent to-black/20" />

      {/* Content */}
      <div
        dir="ltr"
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-28 pt-36 md:px-10"
      >
        <div className="grid w-full items-center gap-12 lg:grid-cols-2">

          {/* Text */}
          <div dir="rtl" className="order-2 text-right lg:order-1">

            <span className="text-sm font-bold text-[#F28C38]">
              مقصدهای شگفت‌انگیز ایران
            </span>

            <h1 className="mt-6 text-4xl font-black leading-[1.7] md:text-5xl lg:text-6xl">
              {slide.title}
              <br />
              <span className="text-[#F28C38]">
                {slide.highlight}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-9 text-white/80 md:text-base">
              {slide.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/destinations"
                className="rounded-xl bg-[#F28C38] px-8 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#ff9b4d]"
              >
                کشف مقصدها
              </Link>

              <Link
                href="/attractions"
                className="rounded-xl border border-[#F28C38] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#F28C38]/15"
              >
                جاذبه‌های گردشگری
                <span className="mr-3 text-[#F28C38]">←</span>
              </Link>
            </div>

            <Link
              href="/destinations"
              className="mt-5 flex max-w-md items-center justify-center rounded-xl border border-white/15 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur-lg transition hover:bg-white/20"
            >
              بیا ماجراجویی بعدی رو شروع کنیم!
            </Link>
          </div>

          {/* Floating Images */}
          <div className="order-1 flex flex-col items-center lg:order-2">

            {/* Search */}
            <form
              action="/destinations"
              method="GET"
              dir="rtl"
              className="mb-10 flex w-full max-w-sm items-center rounded-full border border-[#F28C38]/70 bg-black/20 px-5 py-3 backdrop-blur-xl"
            >
              <input
                type="search"
                name="q"
                placeholder="جستجوی مقصد..."
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/60"
              />

              <button
                type="submit"
                aria-label="جستجو"
                className="text-xl text-[#F28C38]"
              >
                ⌕
              </button>
            </form>

            {/* Image Cards */}
            <div
              dir="ltr"
              className="relative mx-auto h-[350px] w-full max-w-[480px] sm:h-[440px]"
            >

              {/* First Image */}
              <div className="absolute left-0 top-0 h-[75%] w-[55%] overflow-hidden rounded-[1.5rem] border border-white/30 shadow-2xl transition duration-700 hover:-translate-y-3">
                <Image
                  key={slide.imageOne}
                  src={slide.imageOne}
                  alt={slide.location}
                  fill
                  sizes="250px"
                  className="object-cover"
                />
              </div>

              {/* Second Image */}
      <div className="absolute bottom-0 right-0 h-[75%] w-[55%] overflow-hidden rounded-[1.5rem] border-[3px] border-white shadow-[0_15px_50px_rgba(0,0,0,0.4)] transition duration-700 hover:-translate-y-3">
  <Image
    key={slide.imageTwo}
    src={slide.imageTwo}
    alt={slide.location}
    fill
    sizes="250px"
    className="object-cover"
  />
</div>

              {/* Decorative Border */}
            

            </div>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-7 left-0 right-0 z-20 mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">

        <div className="flex items-center gap-3">
          {heroSlides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`اسلاید ${index + 1}`}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-500 ${
                currentSlide === index
                  ? "w-12 bg-[#F28C38]"
                  : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>

        <span className="text-xs text-white/60">
          IRAN · DISCOVER MORE
        </span>
      </div>
    </section>
  );
}
