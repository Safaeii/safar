
export interface HeroSlide {
  id: number;
  title: string;
  highlight: string;
  description: string;
  location: string;
  image: string;
}

export const heroSlides = [
  {
    id: 1,
    location: "تخت جمشید",
    title: "سفر کن،",
    highlight: "ایران را کشف کن",
    description:
      "از شکوه تاریخ تا زیبایی طبیعت ایران؛ مقصدهای شگفت‌انگیز منتظر تو هستند.",
    image: "/images/hero-1.jpg",
    imageOne: "/images/card-1.jpg",
    imageTwo: "/images/card-2.jpg",
  },
  {
    id: 2,
    location: "طبیعت شمال",
    title: "به دل طبیعت،",
    highlight: "زندگی را تجربه کن",
    description:
      "در جاده‌های سرسبز قدم بزن و زیبایی‌های پنهان ایران را کشف کن.",
    image: "/images/hero-2.jpg",
    imageOne: "/images/card-3.jpg",
    imageTwo: "/images/card-4.jpg",
  },
  {
    id: 3,
    location: "جزیره کیش",
    title: "ماجراجویی کن،",
    highlight: "خاطره بساز",
    description:
      "از سواحل آرام تا مقصدهای دیدنی، تجربه‌ای متفاوت از سفر در انتظار توست.",
    image: "/images/hero-3.jpg",
    imageOne: "/images/card-5.jpg",
    imageTwo: "/images/card-6.jpg",
  },
];
