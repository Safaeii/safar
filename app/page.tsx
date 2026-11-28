
import Header from "@/components/shared/Header";
import HeroSlider from "@/components/shared/Hero/HeroSlider";

export default function Home() {
  return (
    <>
      <Header transparent />

      <main className="min-h-screen">
        <HeroSlider />
      </main>
    </>
  );
}
