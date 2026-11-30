
import Header from "@/components/shared/Header";
import HeroSlider from "@/components/shared/Hero/HeroSlider";
import Footer from "@/components/shared/Footer";

export default function Home() {
  return (
    <>
      <Header transparent />

      <main className="min-h-screen">
        <HeroSlider />
      </main>

      <Footer />
    </>
  );
}
