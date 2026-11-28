
import Header from "@/components/shared/Header";
import Hero from "@/components/shared/Hero";
import PopularDestinations from "@/features/destinations/components/PopularDestinations";

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1">
        <Hero />
        <PopularDestinations />
      </main>
    </>
  );
}
