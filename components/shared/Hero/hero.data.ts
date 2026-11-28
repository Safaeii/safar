
export interface HeroSlide {
  id: number;
  title: string;
  highlight: string;
  description: string;
  location: string;
  image: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: "ماجراجویی بعدی تو",
    highlight: "از اینجا شروع می‌شود",
    description:
      "از طبیعت بکر تا شهرهای تاریخی، مقصدهای شگفت‌انگیز ایران را کشف کن.",
    location: "ایران",
    image: "/images/hero-iran.jpeg",
  },
  {
    id: 2,
    title: "زیبایی را",
    highlight: "زندگی کن",
    description:
      "به دل طبیعت بزن و تجربه‌هایی فراموش‌نشدنی برای خودت بساز.",
    location: "شمال ایران",
    image: "/images/hero-nature.jpg",
  },
  {
    id: 3,
    title: "رد پای تاریخ را",
    highlight: "دنبال کن",
    description:
      "از معماری باشکوه و جاذبه‌های تاریخی ایران دیدن کن.",
    location: "اصفهان و شیراز",
    image: "/images/hero-history.jpg",
  },
];
