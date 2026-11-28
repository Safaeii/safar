
import { Suspense } from "react";

import Header from "@/components/shared/Header";
import SearchDestinations from "@/features/destinations/components/SearchDestinations";

import {
  getDestinations,
  getDestinationDetails,
} from "@/features/destinations/services/destination.service";

async function DestinationsContent() {
  const data = await getDestinations();

  const destinations = await Promise.all(
    data.destinations
      .filter((destination) => destination.name?.trim())
      .map(async (destination) => {
        try {
          return await getDestinationDetails(destination.xid);
        } catch {
          return null;
        }
      })
  );

  const validDestinations = destinations.filter(
    (destination) => destination !== null
  );

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-16 lg:px-8">
      {/* Page Header */}
      <div className="mb-12">
        <span className="text-sm font-bold tracking-wide text-accent">
          SAFAR DESTINATIONS
        </span>

        <h1 className="mt-3 text-3xl font-extrabold text-primary md:text-5xl">
          مقصدهای گردشگری
        </h1>

        <p className="mt-4 max-w-2xl leading-8 text-muted">
          مقصدهای جذاب ایران رو کشف کن و برای ماجراجویی بعدی خودت برنامه‌ریزی کن.
        </p>
      </div>

      {/* Search and Destinations */}
      <SearchDestinations destinations={validDestinations} />
    </main>
  );
}

export default function DestinationsPage() {
  return (
    <>
      <Header />

      <Suspense
        fallback={
          <main className="flex-1 px-5 py-20 text-center">
            <p className="text-muted">
              در حال دریافت مقصدهای گردشگری...
            </p>
          </main>
        }
      >
        <DestinationsContent />
      </Suspense>
    </>
  );
}
