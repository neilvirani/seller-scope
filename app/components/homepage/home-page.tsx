import { HeroSection } from "./hero-section";
import { ProfitCalculator } from "./profit-calculator";
import { ReviewAnalyzerSection } from "./review-analyzer-section";

export function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <HeroSection />
          <ProfitCalculator />
        </div>
      </section>
      <ReviewAnalyzerSection />
    </main>
  );
}
