import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import MarqueeStats from "@/components/MarqueeStats";
import Features from "@/components/Features";
import ManualControls from "@/components/ManualControls";
import GridShowcase from "@/components/GridShowcase";
import TechSpecs from "@/components/TechSpecs";
import Screenshots from "@/components/Screenshots";
import Download from "@/components/Download";
import Feedback from "@/components/Feedback";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <MarqueeStats />
        <Features />
        <ManualControls />
        <GridShowcase />
        <TechSpecs />
        <Screenshots />
        <Download />
        <Feedback />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
