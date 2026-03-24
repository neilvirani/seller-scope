const highlights = [
  { eyebrow: "Fast checks", title: "Instant ROI" },
  { eyebrow: "Simple UI", title: "No clutter" },
  { eyebrow: "Future modules", title: "Review AI" },
];

export function HeroSection() {
  return (
    <div>
      <div className="mb-4 inline-flex rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-600">
        SellerScope MVP
      </div>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Profit analysis and product research for Amazon sellers
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">
        Check product profitability in seconds. Start with a simple MVP
        calculator, then expand into review analysis, opportunity scoring, and
        seller workflows.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {highlights.map((highlight) => (
          <div
            key={highlight.title}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <p className="text-sm text-slate-500">{highlight.eyebrow}</p>
            <p className="mt-2 text-lg font-semibold">{highlight.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
