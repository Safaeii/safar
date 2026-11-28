
import Link from "next/link";

import {
  getDestinations,
  getDestinationDetails,
} from "../services/destination.service";

import type { DestinationDetails } from "../types/destination";

export default async function PopularDestinations() {
  const data = await getDestinations();

  // انتخاب ۶ مقصد برتر
  const popularDestinations = data.destinations
    .filter((destination) => destination.name?.trim())
    .toSorted((a, b) => b.rate - a.rate)
    .slice(0, 6);

  // دریافت جزئیات مقصدها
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
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="text-sm font-bold tracking-wide text-accent">
            مجله سفر SAFAR
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-primary md:text-4xl">
            مقصدهایی برای کشف کردن
          </h2>

          <p className="mt-4 max-w-xl leading-8 text-muted">
            از جاذبه‌های تاریخی تا طبیعت شگفت‌انگیز؛
            مقصد بعدی ماجراجویی خودت رو پیدا کن.
          </p>
        </div>

        <span className="text-sm text-muted">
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
                className={`group relative min-h-[280px] overflow-hidden rounded-3xl bg-primary ${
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
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-dark" />
                )}

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

                {/* Destination Information */}
                <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">

                  <span className="inline-block rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs backdrop-blur-md">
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
                    <span>★</span>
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

                  <span className="mt-5 inline-block text-sm font-semibold text-orange-300 transition group-hover:translate-x-[-4px]">
                    مشاهده جزئیات ←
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
