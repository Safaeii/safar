
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";

import Header from "@/components/shared/Header";
import { getDestinationDetails } from "@/features/destinations/services/destination.service";

interface DestinationPageProps {
  params: Promise<{
    xid: string;
  }>;
}

// بخش دریافت اطلاعات مقصد
async function DestinationContent({
  params,
}: DestinationPageProps) {
  await connection();

  const { xid } = await params;

  let destination;

  try {
    destination = await getDestinationDetails(xid);
  } catch {
    notFound();
  }

  const image =
    destination.preview?.source || destination.image;

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-12 lg:px-8">
      <article>
        {/* Destination Image */}
        <div className="relative min-h-[300px] overflow-hidden rounded-3xl bg-primary md:min-h-[500px]">
          {image ? (
            <img
              src={image}
              alt={destination.name}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-dark" />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-12">
            <span className="rounded-full border border-white/30 bg-white/15 px-4 py-2 text-sm backdrop-blur-md">
              مقصد گردشگری
            </span>

            <h1 className="mt-5 text-3xl font-extrabold md:text-5xl">
              {destination.name}
            </h1>

            {destination.rate && (
              <p className="mt-4 text-white/85">
                ★ امتیاز گردشگری: {destination.rate}
              </p>
            )}
          </div>
        </div>

        {/* Destination Description */}
        <section className="mt-12">
          <h2 className="text-2xl font-extrabold text-primary">
            درباره این مقصد
          </h2>

          <p className="mt-5 max-w-4xl whitespace-pre-line text-base leading-9 text-foreground">
            {destination.wikipedia_extracts?.text ||
              "در حال حاضر توضیحی برای این مقصد ثبت نشده است."}
          </p>
        </section>

        {/* Destination Categories */}
        {destination.kinds && (
          <section className="mt-10">
            <h2 className="text-xl font-bold text-primary">
              دسته‌بندی مقصد
            </h2>

            <p className="mt-3 text-muted">
              {destination.kinds.split(",").join("، ")}
            </p>
          </section>
        )}

        {/* Destination Location */}
        {destination.point && (
          <section className="mt-12">
            <h2 className="text-2xl font-extrabold text-primary">
              موقعیت مکانی
            </h2>

            <p className="mt-3 text-sm text-muted">
              موقعیت این جاذبه گردشگری روی نقشه
            </p>

            <div className="mt-6 overflow-hidden rounded-3xl border border-border">
              <iframe
                title={`موقعیت ${destination.name} روی نقشه`}
                src={`https://www.google.com/maps?q=${destination.point.lat},${destination.point.lon}&output=embed`}
                width="100%"
                height="400"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href={`https://www.google.com/maps?q=${destination.point.lat},${destination.point.lon}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-semibold text-accent hover:text-accent-hover"
            >
              مشاهده مسیر در Google Maps ←
            </a>
          </section>
        )}

        {/* Wikipedia Link */}
        {destination.wikipedia && (
          <a
            href={destination.wikipedia}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block font-semibold text-accent hover:text-accent-hover"
          >
            مطالعه بیشتر در ویکی‌پدیا
          </a>
        )}
      </article>
    </main>
  );
}

// صفحه اصلی جزئیات مقصد
export default function DestinationPage({
  params,
}: DestinationPageProps) {
  return (
    <>
      <Header />

      <Suspense
        fallback={
          <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-20 text-center">
            <p className="text-muted">
              در حال دریافت اطلاعات مقصد...
            </p>
          </main>
        }
      >
        <DestinationContent params={params} />
      </Suspense>
    </>
  );
}
