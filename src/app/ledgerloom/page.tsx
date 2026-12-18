import {
  Capabilities,
  Faq,
  FinalCall,
  Footer,
  Hero,
  HowItWorks,
  Nav,
  Pricing,
  WhyMatched,
} from "@/features/ledgerloom/components/sections";

export default function LedgerloomPage() {
  return (
    <main>
      <Nav />
      <Hero />
      <HowItWorks />
      <WhyMatched />
      <Capabilities />
      <Pricing />
      <Faq />
      <FinalCall />
      <Footer />
    </main>
  );
}
