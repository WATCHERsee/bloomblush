import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Gallery />
        <About />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
