import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import HowItWorks from "@/components/HowItWorks";
import Vision from "@/components/Vision";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Problem />
        <HowItWorks />
        <Vision />
        <SiteFooter />
      </main>
    </>
  );
}
