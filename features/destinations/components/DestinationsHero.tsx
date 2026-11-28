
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

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);

    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section className="relative mb-14 h-[480px] overflow-hidden rounded-3xl bg-primary md:h-[550px]">
      {/* Background Image */}
      <div
        key={slide.image}
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{
          backgroundImage: `url("${slide.image}")`,
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/45 to-black/10" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center px-7 md:px-16">
        <div className="max-w-2xl text-white">
          <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold tracking-wider backdrop-blur">
            SAFAR DESTINATIONS
          </span>

          <p className="mt-7 text-sm font-medium text-orange-300">
            {slide.location}
          </p>

          <h1 className="mt-3 text-4xl font-extrabold leading-relaxed md:text-6xl">
            {slide.title}
          </h1>

          <h2 className="mt-3 text-lg font-bold text-orange-300 md:text-2xl">
            {slide.subtitle}
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-8 text-white/80 md:text-base">
            {slide.description}
          </p>

          <a
            href="#destinations-list"
            className="mt-8 inline-flex rounded-xl bg-accent px-7 py-3.5 text-sm font-bold text-white transition hover:bg-accent-hover"
          >
            کشف مقصدها
          </a>
        </div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-7 left-7 z-20 flex items-center gap-3 md:left-16">
        <button
          type="button"
          onClick={previousSlide}
          aria-label="اسلاید قبلی"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/10 text-xl text-white backdrop-blur transition hover:bg-white hover:text-primary"
        >
          →
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="اسلاید بعدی"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/10 text-xl text-white backdrop-blur transition hover:bg-white hover:text-primary"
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
              className={`h-2 rounded-full transition-all ${
                currentSlide === index
                  ? "w-8 bg-accent"
                  : "w-2 bg-white/60"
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
