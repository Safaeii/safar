
import Link from "next/link";

import {
  getDestinations,
  getDestinationDetails,
} from "../services/destination.service";

import type { DestinationDetails } from "../types/destination";

export default async function PopularDestinations() {
  const data = await getDestinations();

  const popularDestinations = data.destinations
    .filter((destination) => destination.name?.trim())
    .toSorted((a, b) => b.rate - a.rate)
    .slice(0, 6);

  const details = await Promise.all(
    popularDestinations.map(async (destination) => {
      try {
        return await getDestinationDetails(destination.xid);
      } catch {
        return null;
      }
    })
  );

  const destinations = details.filter(
    (destination): destination is DestinationDetails =>
      destination !== null
  );

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8">

      {/* Section Header */}
      <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 text-sm font-bold tracking-wide text-accent">
            <span className="h-2 w-2 rounded-full bg-accent" />
            SAFAR DISCOVER
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-relaxed text-primary md:text-4xl">
            مقصدهایی برای
            <span className="text-accent"> کشف کردن</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-8 text-muted md:text-base">
            از جاذبه‌های تاریخی تا طبیعت شگفت‌انگیز؛
            مقصد بعدی ماجراجویی خودت رو پیدا کن.
          </p>
        </div>

        <span className="rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold text-muted shadow-sm">
          {destinations.length} مقصد منتخب
        </span>
      </div>

      {/* Editorial Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">

        {destinations.map((destination, index) => {
          const image =
            destination.preview?.source || destination.image;

          const isFeatured = index === 0;

          return (
            <Link
              key={destination.xid}
              href={`/destinations/${destination.xid}`}
              className="block"
            >
              <article
                className={`group relative min-h-[280px] overflow-hidden rounded-[1.75rem] bg-primary shadow-md transition duration-500 hover:-translate-y-1 hover:shadow-xl ${
                  isFeatured
                    ? "sm:col-span-2 sm:row-span-2 lg:min-h-[580px]"
                    : "lg:min-h-[280px]"
                }`}
              >
                {/* Destination Image */}
                {image ? (
                  <img
                    src={image}
                    alt={destination.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-dark" />
                )}

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent transition duration-500 group-hover:from-black/90" />

                {/* Destination Information */}
                <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">

                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-xl">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    {isFeatured
                      ? "پیشنهاد ویژه Safar"
                      : "مقصد گردشگری"}
                  </span>

                  <h3
                    className={`mt-4 font-extrabold leading-relaxed ${
                      isFeatured
                        ? "text-3xl md:text-5xl"
                        : "text-xl md:text-2xl"
                    }`}
                  >
                    {destination.name}
                  </h3>

                  <div className="mt-3 flex items-center gap-2 text-sm text-white/80">
                    <span className="text-accent">★</span>
                    <span>
                      امتیاز گردشگری:{" "}
                      {destination.rate || "ثبت نشده"}
                    </span>
                  </div>

                  {destination.wikipedia_extracts?.text &&
                    isFeatured && (
                      <p className="mt-4 line-clamp-2 max-w-xl text-sm leading-7 text-white/80">
                        {destination.wikipedia_extracts.text}
                      </p>
                    )}

                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-orange-300 transition-all duration-300 group-hover:gap-4">
                    مشاهده جزئیات
                    <span>←</span>
                  </span>

                </div>
              </article>
            </Link>
          );
        })}

      </div>
    </section>
  );
}
