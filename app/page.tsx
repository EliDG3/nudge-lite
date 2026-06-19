import Hero from "@/components/Hero";
import NudgeExamples from "@/components/NudgeExamples";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main className="min-h-screen">
      <Hero />
      <NudgeExamples />
      <HowItWorks />
      <Footer />
    </main>
  );
}
