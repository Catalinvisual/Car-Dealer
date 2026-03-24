import Hero from "@/components/home/Hero";
import QuickSearch from "@/components/home/QuickSearch";
import Services from "@/components/home/Services";
import About from "@/components/home/About";
import FeaturedCars from "@/components/home/FeaturedCars";
import Testimonials from "@/components/home/Testimonials";
import News from "@/components/home/News";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickSearch />
      <Services />
      <About />
      <FeaturedCars />
      <Testimonials />
      <News />
    </>
  );
}
