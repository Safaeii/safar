
"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    title: "تخت جمشید",
    subtitle: "شکوه تاریخ ایران را از نزدیک لمس کن",
    description:
      "در میان ستون‌های باشکوه و آثار به‌جامانده از تمدن هخامنشی قدم بزن.",
    location: "فارس، ایران",
    image:
      "https://www.worldatlas.com/r/w1200/upload/68/df/6f/shutterstock-546754027.jpg",
  },
  {
    title: "میدان نقش جهان",
    subtitle: "زیبایی معماری ایرانی در قلب اصفهان",
    description:
      "از معماری صفوی، بازارهای تاریخی و فضای بی‌نظیر یکی از زیباترین میدان‌های جهان لذت ببر.",
    location: "اصفهان، ایران",
    image:
      "https://media-cdn.tripadvisor.com/media/photo-c/1280x250/0a/e3/57/e4/panorama-dalla-terrazza.jpg",
  },
  {
    title: "باداب سورت",
    subtitle: "جادوی طبیعت در پله‌های رنگارنگ",
    description:
      "چشم‌اندازی شگفت‌انگیز از چشمه‌های پلکانی و طبیعت بکر شمال ایران.",
    location: "مازندران، ایران",
    image:
      "https://i.natgeofe.com/n/96945883-98fe-406d-b6cc-92ec1e5e9bd3/travertine-terrace-badab-e-surt-iran_3x2.jpg",
  },
];

export default function DestinationsHero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  const slide = slides[currentSlide];

  return (
    <section className="relative mb-14 h-[420px] overflow-hidden rounded-[2rem] bg-primary shadow-xl md:h-[480px]">
      {/* Background Images */}
      {slides.map((item, index) => (
        <div
          key={item.title}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentSlide === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className={`absolute inset-0 bg-cover bg-center ${
              currentSlide === index ? "animate-hero-zoom" : ""
            }`}
            style={{
              backgroundImage: `url("${item.image}")`,
            }}
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/45 to-black/15" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center px-6 md:px-16">
        <div className="max-w-2xl text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold tracking-wider text-white backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-accent" />
            SAFAR DESTINATIONS
          </span>

          <p className="mt-7 text-sm font-semibold text-orange-300">
            {slide.location}
          </p>

          <h1 className="mt-3 text-4xl font-extrabold leading-relaxed drop-shadow-lg md:text-6xl">
            {slide.title}
          </h1>

          <h2 className="mt-3 text-lg font-bold text-orange-300 md:text-2xl">
            {slide.subtitle}
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-8 text-white/85 md:text-base">
            {slide.description}
          </p>

          <a
            href="#destinations-list"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-accent px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-accent-hover"
          >
            کشف مقصدها
            <span>←</span>
          </a>
        </div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-7 left-7 z-20 flex items-center gap-3 md:left-16">
        <button
          type="button"
          onClick={previousSlide}
          aria-label="اسلاید قبلی"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-xl text-white backdrop-blur-xl transition hover:bg-white hover:text-primary"
        >
          →
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="اسلاید بعدی"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-xl text-white backdrop-blur-xl transition hover:bg-white hover:text-primary"
        >
          ←
        </button>

        <div className="mr-3 flex items-center gap-2">
          {slides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`رفتن به اسلاید ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? "w-8 bg-accent"
                  : "w-2 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Slide Number */}
      <div className="absolute bottom-8 right-7 z-20 font-english text-sm text-white/80 md:right-16">
        0{currentSlide + 1} / 0{slides.length}
      </div>
    </section>
  );
}
