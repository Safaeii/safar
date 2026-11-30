
import { Suspense } from "react";

import Header from "@/components/shared/Header";
import DestinationsHero from "@/features/destinations/components/DestinationsHero";
import SearchDestinations from "@/features/destinations/components/SearchDestinations";
import Footer from "@/components/shared/Footer";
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
    <main className="min-h-screen flex-1 overflow-hidden bg-[#102D27] px-5 py-12 lg:px-8">
      <div className="mx-auto w-full max-w-7xl">

        <DestinationsHero />

        <section id="destinations-list" className="mt-16">
          <SearchDestinations destinations={validDestinations} />
        </section>

      </div>
    </main>
  );
}

export default function DestinationsPage() {
  return (
    <div className="min-h-screen bg-[#102D27]">
      <Header />

      <Suspense
        fallback={
          <main className="flex-1 bg-[#102D27] px-5 py-20 text-center">
            <p className="text-white/60">
              در حال دریافت مقصدهای گردشگری...
            </p>
          </main>
        }
      >
        <DestinationsContent />
      </Suspense>
      <Footer/>
    </div>
  );
}
