import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeBand from "@/components/MarqueeBand";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <>
      <Cursor />
      <ScrollProgress />
      <main>
        <Navbar />
        <Hero />
        <MarqueeBand />
        <Services />
        <Process />
        <Features />
        <Pricing />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
