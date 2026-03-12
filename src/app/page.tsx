import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Amenities from "@/components/Amenities";
import Classes from "@/components/Classes";
import Training from "@/components/Training";
import Pricing from "@/components/Pricing";
import WhyUs from "@/components/WhyUs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Amenities />
      <Classes />
      <Training />
      <Pricing />
      <WhyUs />
      <Footer />
    </>
  );
}
