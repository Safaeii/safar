
import { getDestinations } from "../services/destination.service";

export default async function PopularDestinations() {
  const data = await getDestinations();

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 lg:px-8">
      <div className="mb-8">
        <span className="text-sm font-semibold text-accent">
          مقصدهای گردشگری
        </span>

        <h2 className="mt-2 text-3xl font-extrabold text-primary">
          مقصدهای محبوب ایران
        </h2>

        <p className="mt-3 text-muted">
          مکان‌های دیدنی را کشف کن و برای سفر بعدی خودت ایده بگیر.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {data.destinations.map((destination) => (
          <article
            key={destination.xid}
            className="rounded-2xl border border-border bg-surface p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h3 className="text-lg font-bold text-foreground">
              {destination.name || "مقصد بدون نام"}
            </h3>

            <p className="mt-3 text-sm text-muted">
              امتیاز گردشگری: {destination.rate ?? "ثبت نشده"}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
