
"use client";

import Image from "next/image";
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
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-primary">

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
            className={`object-cover ${
              currentSlide === index ? "animate-hero-zoom" : ""
            }`}
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/40 to-black/50" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-28 pb-24 text-center text-white">

        {/* Badge */}
        <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold backdrop-blur-lg">
          <span className="text-accent">●</span>
          سفر، کشف، لذت
        </div>

        {/* Title */}
        <h1 className="mt-8 text-4xl font-extrabold leading-relaxed drop-shadow-lg md:text-6xl lg:text-7xl">
          {slide.title}
          <span className="text-accent">
            {" "}
            {slide.highlight}
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-9 text-white/90 md:text-xl">
          {slide.description}
        </p>

        {/* Search */}
        <form
          action="/destinations"
          method="GET"
          className="mx-auto mt-12 flex max-w-4xl flex-col items-center gap-3 rounded-full border border-white/30 bg-white/20 p-3 shadow-2xl backdrop-blur-xl sm:flex-row"
        >
          <div className="flex w-full flex-1 items-center gap-4 px-5">
            <span className="text-3xl text-white">⌕</span>

            <div className="flex-1 text-right">
              <label
                htmlFor="hero-search"
                className="block text-sm font-bold text-white"
              >
                مقصد سفر
              </label>

              <input
                id="hero-search"
                type="search"
                name="q"
                placeholder="کجا دوست داری سفر کنی؟"
                className="mt-1 w-full bg-transparent py-2 text-sm text-white outline-none placeholder:text-white/75"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-accent px-9 py-5 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-accent-hover sm:w-auto"
          >
            جستجوی مقصد
          </button>
        </form>

        {/* Slider Controls */}
        <div className="mt-10 flex items-center justify-center gap-3">
          {heroSlides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`اسلاید ${index + 1}`}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? "w-10 bg-accent"
                  : "w-2 bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/80">
        <span className="text-xs">برای کشف بیشتر اسکرول کن</span>
        <span className="animate-bounce text-2xl">↓</span>
      </div>
    </section>
  );
}

