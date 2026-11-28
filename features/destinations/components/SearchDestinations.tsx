
"use client";

import { useState } from "react";
import Link from "next/link";

import type { DestinationDetails } from "../types/destination";

interface SearchDestinationsProps {
  destinations: DestinationDetails[];
}

const categories = [
  { label: "همه مقصدها", value: "all" },
  { label: "معماری", value: "architecture" },
  { label: "معماری تاریخی", value: "historic_architecture" },
  { label: "آثار تاریخی", value: "historic_object" },
  { label: "مذهبی", value: "religion" },
  { label: "موزه‌ها", value: "museums" },
  { label: "باغ و پارک", value: "gardens_and_parks" },
  { label: "فرهنگی", value: "cultural" },
  { label: "سینما", value: "cinemas" },
  { label: "تفریح و سرگرمی", value: "theatres_and_entertainments" },
];

export default function SearchDestinations({
  destinations,
}: SearchDestinationsProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  const filteredDestinations = destinations.filter((destination) => {
    const matchesSearch = destination.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const destinationKinds = (destination.kinds || "").split(",");

    const matchesCategory =
      selectedCategory === "all" ||
      destinationKinds.includes(selectedCategory);

    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(
    filteredDestinations.length / itemsPerPage
  );

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentDestinations = filteredDestinations.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  function handleSearch(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  function handleCategory(value: string) {
    setSelectedCategory(value);
    setCurrentPage(1);
  }

  return (
    <section className="pb-20">

      {/* Search and Filters */}
      <div className="mb-14 rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/10 backdrop-blur-2xl md:p-9">

        <div className="mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-orange-300">
            <span className="h-2 w-2 rounded-full bg-accent" />
            SAFAR DISCOVER
          </span>

          <h2 className="mt-4 text-2xl font-extrabold text-white md:text-3xl">
            مقصد مورد نظرت رو پیدا کن
          </h2>

          <p className="mt-3 text-sm leading-8 text-white/55">
            بین جاذبه‌های گردشگری جستجو کن و مقصد بعدی سفرت رو انتخاب کن.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative">
          <span className="absolute right-5 top-1/2 -translate-y-1/2 text-2xl text-white/60">
            ⌕
          </span>

          <input
            type="search"
            value={search}
            onChange={(event) => handleSearch(event.target.value)}
            placeholder="نام مقصد مورد نظرت رو جستجو کن..."
            className="w-full rounded-2xl border border-white/10 bg-white/[0.07] py-4 pr-14 pl-5 text-white outline-none transition placeholder:text-white/35 focus:border-accent/60 focus:bg-white/10 focus:ring-4 focus:ring-accent/10"
          />
        </div>

        {/* Category Filters */}
        <div className="mt-9">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-white">
              دسته‌بندی مقصدها
            </h3>

            <span className="text-xs text-white/45">
              نوع جاذبه رو انتخاب کن
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => handleCategory(category.value)}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold backdrop-blur-lg transition-all duration-300 ${
                  selectedCategory === category.value
                    ? "border-accent bg-accent text-white shadow-lg shadow-accent/20"
                    : "border-white/10 bg-white/[0.05] text-white/75 hover:border-white/30 hover:bg-white/10 hover:text-white"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold tracking-widest text-orange-300">
            DESTINATIONS
          </span>

          <h2 className="mt-3 text-2xl font-extrabold text-white">
            مقصدهای گردشگری
          </h2>

          <p className="mt-2 text-sm text-white/50">
            {filteredDestinations.length} مقصد برای کشف پیدا شد
          </p>
        </div>

        <span className="rounded-full border border-white/10 bg-white/[0.06] px-5 py-2.5 text-xs font-semibold text-white/70 backdrop-blur-xl">
          {currentPage} / {Math.max(totalPages, 1)}
        </span>
      </div>

      {/* Destinations Grid */}
      {currentDestinations.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {currentDestinations.map((destination) => {
            const image =
              destination.preview?.source || destination.image;

            return (
              <Link
                key={destination.xid}
                href={`/destinations/${destination.xid}`}
                className="group block"
              >
                <article className="relative min-h-[340px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.06] shadow-xl shadow-black/10 transition-all duration-500 hover:-translate-y-2 hover:border-white/25 hover:shadow-2xl">

                  {/* Destination Image */}
                  {image ? (
                    <img
                      src={image}
                      alt={destination.name}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-dark" />
                  )}

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071D18] via-black/20 to-black/5" />

                  {/* Glass Label */}
                  <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-xl">
                    SAFAR
                  </span>

                  {/* Destination Information */}
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">

                    <span className="text-xs font-medium text-orange-300">
                      مقصد گردشگری
                    </span>

                    <h3 className="mt-3 line-clamp-2 text-xl font-extrabold leading-relaxed md:text-2xl">
                      {destination.name}
                    </h3>

                    <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-4">
                      <div className="flex items-center gap-2 text-sm text-white/70">
                        <span className="text-lg text-orange-300">★</span>
                        <span>
                          امتیاز: {destination.rate || "ثبت نشده"}
                        </span>
                      </div>

                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-lg text-white backdrop-blur-xl transition-all duration-300 group-hover:border-accent group-hover:bg-accent">
                        ←
                      </span>
                    </div>

                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] px-5 py-20 text-center shadow-xl backdrop-blur-xl">
          <span className="text-4xl text-white/50">⌕</span>

          <h3 className="mt-5 text-xl font-extrabold text-white">
            مقصدی پیدا نشد!
          </h3>

          <p className="mt-3 text-sm text-white/50">
            نام یا دسته‌بندی دیگری رو امتحان کن.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCategory("all");
              setCurrentPage(1);
            }}
            className="mt-7 rounded-xl bg-accent px-7 py-3.5 text-sm font-bold text-white transition hover:bg-accent-hover"
          >
            پاک کردن فیلترها
          </button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-14 flex flex-col items-center gap-5">
          <p className="text-sm text-white/50">
            صفحه {currentPage} از {totalPages}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded-xl border border-white/10 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white/80 backdrop-blur-xl transition hover:border-white/30 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
            >
              قبلی
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (
              <button
                key={page}
                type="button"
                aria-current={currentPage === page ? "page" : undefined}
                onClick={() => setCurrentPage(page)}
                className={`h-11 min-w-11 rounded-xl border px-3 text-sm font-bold backdrop-blur-xl transition ${
                  currentPage === page
                    ? "border-accent bg-accent text-white shadow-lg shadow-accent/20"
                    : "border-white/10 bg-white/[0.06] text-white/75 hover:border-white/30 hover:bg-white/10"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="rounded-xl border border-white/10 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white/80 backdrop-blur-xl transition hover:border-white/30 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
            >
              بعدی
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

