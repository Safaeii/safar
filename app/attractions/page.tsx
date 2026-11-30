
import { Suspense } from "react";

import Header from "@/components/shared/Header";
import AttractionsHero from "@/features/attractions/components/AttractionsHero";
import AttractionsList from "@/features/attractions/components/AttractionsList";

import { getAttractions } from "@/features/attractions/services/attraction.service";

async function AttractionsContent() {
  const attractions = await getAttractions();

  return <AttractionsList attractions={attractions} />;
}

export default function Attractions() {
  return (
    <main className="min-h-screen bg-[#102D27]">
      <Header />

      <AttractionsHero />

      <Suspense
        fallback={
          <div className="py-24 text-center text-white/60">
            در حال دریافت جاذبه‌های گردشگری...
          </div>
        }
      >
        <AttractionsContent />
      </Suspense>
    </main>
  );
}
