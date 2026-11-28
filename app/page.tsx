
import { Suspense } from "react";

import Header from "@/components/shared/Header";
import Hero from "@/components/shared/Hero";
import PopularDestinations from "@/features/destinations/components/PopularDestinations";

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1">
        <Hero />

        <Suspense
          fallback={
            <section className="mx-auto w-full max-w-7xl px-5 py-16 lg:px-8">
              <p className="text-center text-muted">
                در حال دریافت مقصدهای گردشگری...
              </p>
            </section>
          }
        >
          <PopularDestinations />
        </Suspense>
      </main>
    </>
  );
}
