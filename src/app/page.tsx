import { HeroSection } from "../components/HeroSection";
import { ProfitCalculator } from "../components/ProfitCalculator";
import { ReviewAnalyzer } from "../components/ReviewAnalyzer";

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <HeroSection />
          <ProfitCalculator />
        </div>
      </section>
      <ReviewAnalyzer />
    </main>
  );
}
