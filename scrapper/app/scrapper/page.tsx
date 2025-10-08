import Benefits from "@/app/components/scrapper/Benefits";
import CTA from "@/app/components/scrapper/CTA";
import Demo from "@/app/components/scrapper/Demo";
import FAQ from "@/app/components/scrapper/FAQ";
import Hero from "@/app/components/scrapper/Hero";
import HowItWoks from "@/app/components/scrapper/HowItWoks";
import Pricing from "@/app/components/scrapper/Pricing";
import ProofOfWork from "@/app/components/scrapper/ProofOfWork";
import Statistics from "@/app/components/scrapper/Statistics";
import Testimonials from "@/app/components/scrapper/Testimonials";
import Trust from "@/app/components/scrapper/Trust";
import UseCases from "@/app/components/scrapper/UseCases";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Hero />
      <Trust />
      <Statistics />
      <Benefits />
      <UseCases />
      <HowItWoks />
      <Demo />
      <ProofOfWork />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
    </div>
  );
}
