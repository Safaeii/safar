
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";

import Header from "@/components/shared/Header";
import { getAttractionById } from "@/features/attractions/services/attraction.service";

interface PageProps {
  params: Promise<{
    xid: string;
  }>;
}

async function AttractionDetailsContent({
  params,
}: PageProps) {
  const { xid } = await params;

  const attraction = await getAttractionById(xid);

  if (!attraction) {
    notFound();
  }

  const image =
    attraction.preview?.source || attraction.image;

  const description =
    attraction.wikipedia_extracts?.text ||
    `در حال حاضر اطلاعات کاملی درباره ${attraction.name} در دسترس نیست.`;

  const categories = attraction.kinds
    ?.replaceAll("_", " ")
    .replaceAll(",", "،");

  return (
    <main className="min-h-screen bg-[#102D27] text-white">
      <Header />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-10">
        <div className="group relative min-h-[580px] overflow-hidden rounded-[40px] border border-white/10 bg-[#183A32]">

          {image ? (
            <img
              src={image}
              alt={attraction.name}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#31594B] to-[#102D27]" />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#071C18]/90 via-[#071C18]/20 to-black/10" />

          {/* Floating Information */}
          <div className="absolute bottom-7 right-7 left-7 flex flex-col justify-between gap-6 rounded-[30px] border border-white/20 bg-[#102D27]/80 p-7 backdrop-blur-xl md:flex-row md:items-end md:p-10">

            <div>
              <span className="text-xs font-bold tracking-[0.3em] text-[#F28C38]">
                SAFAR / DISCOVER
              </span>

              <h1 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
                {attraction.name}
              </h1>

              <p className="mt-4 text-sm leading-8 text-white/60">
                سفری تازه برای کشف زیبایی‌ها و روایت‌های این جاذبه
              </p>
            </div>

            <div className="w-fit rounded-2xl bg-[#F28C38] px-6 py-4 text-sm font-bold text-white">
              جاذبه گردشگری
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-5 py-20">

        <div className="grid gap-12 lg:grid-cols-[1fr_350px]">

          {/* Description */}
          <article>
            <span className="text-xs font-bold tracking-[0.3em] text-[#F28C38]">
              ABOUT THIS PLACE
            </span>

            <h2 className="mt-5 text-3xl font-black md:text-4xl">
              داستان این جاذبه
            </h2>

            <div className="mt-8 rounded-[30px] border border-white/10 bg-white/[0.035] p-7 md:p-10">
              <p className="text-base leading-10 text-white/70">
                {description}
              </p>

              {attraction.wikipedia_extracts?.title && (
                <div className="mt-8 border-t border-white/10 pt-6">
                  <span className="text-xs text-white/40">
                    عنوان منبع اطلاعات
                  </span>

                  <p className="mt-2 text-sm font-bold text-[#F28C38]">
                    {attraction.wikipedia_extracts.title}
                  </p>
                </div>
              )}
            </div>

            {/* Categories */}
            <div className="mt-12">
              <h3 className="text-xl font-extrabold">
                دسته‌بندی‌های این مکان
              </h3>

              <div className="mt-5 flex flex-wrap gap-3">
                {categories?.split(",").map((category, index) => (
                  <span
                    key={index}
                    className="rounded-full border border-white/10 bg-white/[0.05] px-5 py-3 text-sm text-white/70"
                  >
                    {category.trim()}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Information Sidebar */}
          <aside className="h-fit rounded-[30px] border border-white/10 bg-[#183A32]/70 p-7">

            <span className="text-xs font-bold tracking-[0.2em] text-[#F28C38]">
              PLACE INFORMATION
            </span>

            <h3 className="mt-4 text-2xl font-black">
              اطلاعات جاذبه
            </h3>

            <div className="mt-8 space-y-7">

              <div>
                <span className="text-xs text-white/40">
                  نام جاذبه
                </span>
                <p className="mt-2 font-bold">
                  {attraction.name}
                </p>
              </div>

              <div className="border-t border-white/10 pt-5">
                <span className="text-xs text-white/40">
                  دسته‌بندی
                </span>
                <p className="mt-2 text-sm leading-7 text-white/80">
                  {categories || "ثبت نشده"}
                </p>
              </div>

              <div className="border-t border-white/10 pt-5">
                <span className="text-xs text-white/40">
                  عرض جغرافیایی
                </span>
                <p className="mt-2 font-bold" dir="ltr">
                  {attraction.point.lat.toFixed(5)}
                </p>
              </div>

              <div className="border-t border-white/10 pt-5">
                <span className="text-xs text-white/40">
                  طول جغرافیایی
                </span>
                <p className="mt-2 font-bold" dir="ltr">
                  {attraction.point.lon.toFixed(5)}
                </p>
              </div>

              <div className="border-t border-white/10 pt-5">
                <span className="text-xs text-white/40">
                  شناسه جاذبه
                </span>
                <p className="mt-2 break-all text-sm text-white/70" dir="ltr">
                  {attraction.xid}
                </p>
              </div>

            </div>

            {/* Map Link */}
            <a
              href={`https://www.google.com/maps?q=${attraction.point.lat},${attraction.point.lon}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#F28C38] px-5 py-4 text-sm font-bold transition hover:bg-[#e47c29]"
            >
              مشاهده روی نقشه
              <span>↗</span>
            </a>

          </aside>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="border-t border-white/10 bg-[#0B211C] py-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 md:flex-row md:items-center">

          <div>
            <span className="text-xs font-bold tracking-[0.3em] text-[#F28C38]">
              EXPLORE MORE
            </span>

            <h2 className="mt-4 text-2xl font-black md:text-3xl">
              ماجراجویی بعدی خودت رو پیدا کن
            </h2>
          </div>

          <Link
            href="/attractions"
            className="w-fit rounded-2xl border border-white/20 px-7 py-4 text-sm font-bold transition hover:border-[#F28C38] hover:bg-[#F28C38] hover:text-white"
          >
            بازگشت به جاذبه‌ها ←
          </Link>

        </div>
      </section>
    </main>
  );
}

export default function AttractionDetailsPage({
  params,
}: PageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#102D27] text-white">
          <p>در حال دریافت اطلاعات جاذبه...</p>
        </main>
      }
    >
      <AttractionDetailsContent params={params} />
    </Suspense>
  );
}
