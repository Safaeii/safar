
import { Suspense } from "react";

import Header from "@/components/shared/Header";
import DestinationsHero from "@/features/destinations/components/DestinationsHero";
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
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-12 lg:px-8">
      <DestinationsHero />

      <section id="destinations-list">
        <SearchDestinations destinations={validDestinations} />
      </section>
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
