import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProblemSection } from "@/components/ProblemSection";
import { HowItWorks } from "@/components/HowItWorks";
import { Features } from "@/components/Features";
import { Analytics } from "@/components/Analytics";
import { Comparison } from "@/components/Comparison";
import { Results } from "@/components/Results";
import { Security } from "@/components/Security";
import { Audience } from "@/components/Audience";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProblemSection />
        <HowItWorks />
        <Features />
        <Analytics />
        <Comparison />
        <Results />
        <Security />
        <Audience />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
