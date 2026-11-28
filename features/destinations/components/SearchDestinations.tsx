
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

  // Filter destinations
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

  // Pagination
  const totalPages = Math.ceil(
    filteredDestinations.length / itemsPerPage
  );

  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentDestinations = filteredDestinations.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Reset page when filters change
  function handleSearch(value: string) {
    setSearch(value);
    setCurrentPage(1);
  }

  function handleCategory(value: string) {
    setSelectedCategory(value);
    setCurrentPage(1);
  }

  return (
    <section className="pb-16">
      {/* Search and Filter Header */}
      <div className="mb-10 rounded-3xl border border-border bg-surface p-5 shadow-sm md:p-7">
        {/* Search Input */}
        <div className="relative">
          <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xl text-muted">
            ⌕
          </span>

          <input
            type="search"
            value={search}
            onChange={(event) => handleSearch(event.target.value)}
            placeholder="نام مقصد مورد نظرت رو جستجو کن..."
            className="w-full rounded-2xl border border-border bg-background py-4 pr-14 pl-5 text-foreground outline-none transition placeholder:text-muted focus:border-primary focus:ring-4 focus:ring-primary/10"
          />
        </div>

        {/* Category Filters */}
        <div className="mt-7">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-bold text-foreground">
              دسته‌بندی مقصدها
            </h3>

            <span className="text-xs text-muted">
              نوع جاذبه رو انتخاب کن
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => handleCategory(category.value)}
                className={`rounded-full border px-4 py-2.5 text-sm font-medium transition duration-200 ${
                  selectedCategory === category.value
                    ? "border-primary bg-primary text-white shadow-md shadow-primary/15"
                    : "border-border bg-background text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="mb-7">
        <h2 className="text-xl font-extrabold text-primary">
          مقصدهای گردشگری
        </h2>

        <p className="mt-2 text-sm text-muted">
          {filteredDestinations.length} مقصد برای کشف پیدا شد
        </p>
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
                className="group overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
              >
                {/* Destination Image */}
                <div className="relative h-64 overflow-hidden bg-primary-light">
                  {image ? (
                    <img
                      src={image}
                      alt={destination.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary to-primary-dark">
                      <span className="text-5xl text-white/50">
                        ✦
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />

                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-primary shadow-sm backdrop-blur">
                    SAFAR
                  </span>
                </div>

                {/* Destination Information */}
                <div className="p-6">
                  <h3 className="line-clamp-1 text-xl font-extrabold text-primary transition group-hover:text-accent">
                    {destination.name}
                  </h3>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted">
                      <span className="text-lg text-accent">★</span>

                      <span>
                        امتیاز گردشگری: {destination.rate || "ثبت نشده"}
                      </span>
                    </div>

                    <span className="text-lg text-accent transition duration-300 group-hover:-translate-x-1">
                      ←
                    </span>
                  </div>

                  <div className="mt-5 border-t border-border pt-4">
                    <span className="text-sm font-bold text-primary transition group-hover:text-accent">
                      مشاهده جزئیات مقصد
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-3xl border border-border bg-surface px-5 py-16 text-center">
          <span className="text-4xl text-muted">⌕</span>

          <h3 className="mt-5 text-xl font-extrabold text-primary">
            مقصدی پیدا نشد!
          </h3>

          <p className="mt-3 text-sm text-muted">
            نام یا دسته‌بندی دیگری رو امتحان کن.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCategory("all");
              setCurrentPage(1);
            }}
            className="mt-6 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition hover:bg-primary-dark"
          >
            پاک کردن فیلترها
          </button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-12 flex flex-col items-center gap-5">
          <p className="text-sm text-muted">
            صفحه {currentPage} از {totalPages}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded-xl border border-border bg-surface px-4 py-3 text-sm font-bold text-primary transition hover:border-primary hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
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
                className={`h-11 min-w-11 rounded-xl border px-3 text-sm font-bold transition ${
                  currentPage === page
                    ? "border-primary bg-primary text-white shadow-md"
                    : "border-border bg-surface text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="rounded-xl border border-border bg-surface px-4 py-3 text-sm font-bold text-primary transition hover:border-primary hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              بعدی
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
