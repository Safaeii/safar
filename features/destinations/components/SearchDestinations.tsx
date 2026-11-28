
"use client";

import { useState } from "react";
import Link from "next/link";

import type { DestinationDetails } from "../types/destination";

interface SearchDestinationsProps {
  destinations: DestinationDetails[];
}

const categories = [
  { label: "همه", value: "all" },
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
  const [sortBy, setSortBy] = useState("default");

  // Filter and sort destinations
  const filteredDestinations = destinations
    .filter((destination) => {
      const matchesSearch = destination.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const destinationKinds = (destination.kinds || "").split(",");

      const matchesCategory =
        selectedCategory === "all" ||
        destinationKinds.includes(selectedCategory);

      return matchesSearch && matchesCategory;
    })
    .toSorted((a, b) => {
      if (sortBy === "rating") {
        return Number(b.rate || 0) - Number(a.rate || 0);
      }

      if (sortBy === "name") {
        return a.name.localeCompare(b.name, "fa");
      }

      return 0;
    });

  return (
    <section>
      {/* Search Input */}
      <div className="mb-6">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="نام مقصد مورد نظرت رو جستجو کن..."
          className="w-full rounded-2xl border border-border bg-surface px-5 py-4 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
        />
      </div>

      {/* Category Filters */}
      <div className="mb-8 flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category.value}
            type="button"
            onClick={() => setSelectedCategory(category.value)}
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
              selectedCategory === category.value
                ? "bg-primary text-white"
                : "border border-border bg-surface text-foreground hover:border-primary hover:text-primary"
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Sort and Results Count */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          {filteredDestinations.length} مقصد پیدا شد
        </p>

        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          className="rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
        >
          <option value="default">ترتیب پیش‌فرض</option>
          <option value="rating">بالاترین امتیاز</option>
          <option value="name">مرتب‌سازی بر اساس نام</option>
        </select>
      </div>

      {/* Destinations Grid */}
      {filteredDestinations.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDestinations.map((destination) => {
            const image =
              destination.preview?.source || destination.image;

            return (
              <Link
                key={destination.xid}
                href={`/destinations/${destination.xid}`}
                className="group overflow-hidden rounded-3xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden bg-primary">
                  {image ? (
                    <img
                      src={image}
                      alt={destination.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-primary to-primary-dark" />
                  )}
                </div>

                <div className="p-6">
                  <h2 className="text-xl font-bold text-primary">
                    {destination.name}
                  </h2>

                  <p className="mt-3 text-sm text-muted">
                    ★ امتیاز گردشگری: {destination.rate || "ثبت نشده"}
                  </p>

                  <span className="mt-5 inline-block font-semibold text-accent">
                    مشاهده جزئیات ←
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-3xl bg-primary-light px-5 py-12 text-center">
          <p className="text-lg font-bold text-primary">
            مقصدی پیدا نشد!
          </p>

          <p className="mt-2 text-sm text-muted">
            نام یا دسته‌بندی دیگری رو امتحان کن.
          </p>
        </div>
      )}
    </section>
  );
}
