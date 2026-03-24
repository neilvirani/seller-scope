"use client";

import { useState } from "react";

const mockInsights = [
  {
    title: "Top Complaints",
    items: [
      "Battery life drops after a few weeks of use.",
      "Instructions are unclear for first-time setup.",
      "Packaging could protect the product better in transit.",
    ],
  },
  {
    title: "Top Praised Features",
    items: [
      "Easy to use once configured.",
      "Compact design fits well in small spaces.",
      "Good value for the price compared to alternatives.",
    ],
  },
  {
    title: "Product Improvement Ideas",
    items: [
      "Include a quick-start guide inside the box.",
      "Upgrade battery consistency in the next revision.",
      "Reinforce packaging corners to reduce shipping damage.",
    ],
  },
];

export function ReviewAnalyzer() {
  const [productInput, setProductInput] = useState("");

  return (
    <section className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-600">
            Review Analyzer MVP
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Turn customer reviews into product insights
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Paste an Amazon URL or ASIN to preview how review analysis can
            surface pain points, praised features, and next product ideas.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <input
              type="text"
              value={productInput}
              onChange={(e) => setProductInput(e.target.value)}
              placeholder="Enter Amazon URL or ASIN"
              className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-400"
            />
            <button
              type="button"
              className="rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-semibold tracking-tight text-white transition hover:bg-slate-800"
            >
              Analyze Reviews
            </button>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {mockInsights.map((insight) => (
              <div
                key={insight.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                  {insight.title}
                </h3>
                <ul className="mt-5 space-y-3.5 text-sm leading-6 text-slate-600">
                  {insight.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
