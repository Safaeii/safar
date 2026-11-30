
"use client";

import { useState } from "react";
import type { OpenTripMapAttraction } from "../types/attraction";

interface AttractionsListProps {
  attractions: OpenTripMapAttraction[];
}

function getCategory(kinds: string): "historical" | "natural" {
  const historicalKeywords = [
    "historic",
    "architecture",
    "archaeology",
    "cultural",
    "museums",
    "monuments",
  ];

  return historicalKeywords.some((keyword) =>
    kinds.toLowerCase().includes(keyword)
  )
    ? "historical"
    : "natural";
}

function AttractionsList({ attractions }: AttractionsListProps) {
  const [activeCategory, setActiveCategory] = useState<
    "all" | "historical" | "natural"
  >("all");

  const filteredData =
    activeCategory === "all"
      ? attractions
      : attractions.filter(
          (item) => getCategory(item.kinds) === activeCategory
        );

  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      {/* Heading */}
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-bold tracking-[0.3em] text-[#F28C38]">
            THE TRAVEL JOURNAL
          </span>

          <h2 className="mt-4 text-3xl font-extrabold text-white md:text-5xl">
            جاذبه‌های دیدنی تهران
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-8 text-white/50">
            از میان جاذبه‌های تاریخی و طبیعی تهران، مقصد بعدی خودت را پیدا کن.
          </p>
        </div>

        <span className="text-sm text-white/40">
          {filteredData.length} جاذبه برای کشف
        </span>
      </div>

      {/* Filters */}
      <div className="mb-14 flex flex-wrap gap-3">
        {[
          { label: "همه جاذبه‌ها", value: "all" },
          { label: "تاریخی", value: "historical" },
          { label: "طبیعی", value: "natural" },
        ].map((category) => (
          <button
            key={category.value}
            onClick={() =>
              setActiveCategory(
                category.value as "all" | "historical" | "natural"
              )
            }
            className={`rounded-full px-6 py-3 text-sm font-bold transition ${
              activeCategory === category.value
                ? "bg-[#F28C38] text-white"
                : "border border-white/10 bg-white/[0.04] text-white/65 hover:border-white/30 hover:text-white"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Editorial Cards */}
      {filteredData.length > 0 ? (
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredData.map((item, index) => {
            const category = getCategory(item.kinds);

            return (
              <article
                key={item.xid}
                className="group relative h-[440px] overflow-hidden rounded-[30px] border border-white/10 bg-[#183A32] shadow-xl transition-all duration-500 hover:-translate-y-3 hover:border-[#F28C38]/50 hover:shadow-2xl"
              >
                {/* Background Image */}
  {(item.preview?.source || item.image) && (
  <img
    src={item.preview?.source || item.image}
    alt={item.name}
    loading="lazy"
    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
  />
)}

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071C18] via-[#071C18]/45 to-transparent" />

                {/* Top Information */}
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6">
                  <span className="text-sm font-bold tracking-widest text-white/70">
                    STORY / {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="rounded-full border border-white/20 bg-black/20 px-4 py-2 text-xs font-bold text-white backdrop-blur-md">
                    {category === "historical"
                      ? "میراث تاریخی"
                      : "طبیعت"}
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <div className="mb-4 h-px w-12 bg-[#F28C38] transition-all duration-500 group-hover:w-24" />

                  <h3 className="text-2xl font-extrabold text-white md:text-3xl">
                    {item.name}
                  </h3>

                  <h4 className="mt-3 text-sm font-bold text-[#F28C38]">
                    {category === "historical"
                      ? "روایتی از تاریخ تهران"
                      : "طبیعت و چشم‌انداز تهران"}
                  </h4>

                  <p className="mt-4 line-clamp-2 text-sm leading-8 text-white/65">
                    دسته‌بندی این جاذبه:{" "}
                    {item.kinds.replaceAll("_", " ").replaceAll(",", "،")}
                  </p>

                  <button
                    type="button"
                    className="mt-6 flex items-center gap-3 text-sm font-bold text-white transition group-hover:text-[#F28C38]"
                  >
                    کشف این جاذبه
                    <span className="transition-transform duration-300 group-hover:-translate-x-2">
                      ←
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="py-16 text-center text-white/60">
          جاذبه‌ای در این دسته‌بندی پیدا نشد.
        </p>
      )}
    </section>
  );
}

export default AttractionsList;
