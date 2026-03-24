"use client";

import { useMemo, useState } from "react";

export default function HomePage() {
  const [sellingPrice, setSellingPrice] = useState(29.99);
  const [productCost, setProductCost] = useState(10);
  const [shippingCost, setShippingCost] = useState(2);
  const [fbaFee, setFbaFee] = useState(4);
  const [referralRate, setReferralRate] = useState(15);

  const { referralFee, totalCost, profit, roi, margin } = useMemo(() => {
    const referralFeeCalc = (sellingPrice * referralRate) / 100;
    const totalCostCalc =
      productCost + shippingCost + fbaFee + referralFeeCalc;
    const profitCalc = sellingPrice - totalCostCalc;
    const roiCalc =
      productCost + shippingCost > 0
        ? (profitCalc / (productCost + shippingCost)) * 100
        : 0;
    const marginCalc =
      sellingPrice > 0 ? (profitCalc / sellingPrice) * 100 : 0;

    return {
      referralFee: referralFeeCalc,
      totalCost: totalCostCalc,
      profit: profitCalc,
      roi: roiCalc,
      margin: marginCalc,
    };
  }, [sellingPrice, productCost, shippingCost, fbaFee, referralRate]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-4 inline-flex rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-600">
              SellerScope MVP
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Profit analysis and product research for Amazon sellers
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-600">
              Check product profitability in seconds. Start with a simple MVP
              calculator, then expand into review analysis, opportunity scoring,
              and seller workflows.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-sm text-slate-500">Fast checks</p>
                <p className="mt-2 text-lg font-semibold">Instant ROI</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-sm text-slate-500">Simple UI</p>
                <p className="mt-2 text-lg font-semibold">No clutter</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-sm text-slate-500">Future modules</p>
                <p className="mt-2 text-lg font-semibold">Review AI</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="mb-6">
              <h2 className="text-2xl font-bold">Profit Calculator</h2>
              <p className="mt-1 text-sm text-slate-500">
                Enter your numbers and see whether the product is worth it.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <NumberField
                label="Selling Price ($)"
                value={sellingPrice}
                onChange={setSellingPrice}
              />
              <NumberField
                label="Product Cost ($)"
                value={productCost}
                onChange={setProductCost}
              />
              <NumberField
                label="Shipping Cost ($)"
                value={shippingCost}
                onChange={setShippingCost}
              />
              <NumberField
                label="FBA Fee ($)"
                value={fbaFee}
                onChange={setFbaFee}
              />
              <NumberField
                label="Referral Rate (%)"
                value={referralRate}
                onChange={setReferralRate}
              />
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <MetricCard
                label="Referral Fee"
                value={`$${referralFee.toFixed(2)}`}
              />
              <MetricCard
                label="Total Cost"
                value={`$${totalCost.toFixed(2)}`}
              />
              <MetricCard
                label="Profit"
                value={`$${profit.toFixed(2)}`}
                highlight={profit > 0}
              />
              <MetricCard
                label="ROI"
                value={`${roi.toFixed(1)}%`}
                highlight={roi > 0}
              />
              <MetricCard
                label="Margin"
                value={`${margin.toFixed(1)}%`}
                highlight={margin > 0}
              />
            </div>

            <div className="mt-6 rounded-2xl bg-slate-100 p-4 text-sm leading-6 text-slate-600">
              Formula: Selling Price - Referral Fee - FBA Fee - Product Cost -
              Shipping Cost
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        type="number"
        step="0.01"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none ring-0 transition focus:border-slate-400"
      />
    </div>
  );
}

function MetricCard({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p
        className={`mt-2 text-2xl font-bold ${
          highlight ? "text-emerald-600" : "text-slate-900"
        }`}
      >
        {value}
      </p>
    </div>
  );
}