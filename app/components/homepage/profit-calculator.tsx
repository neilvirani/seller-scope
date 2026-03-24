"use client";

import { useMemo, useState } from "react";

import { MetricCard } from "./metric-card";
import { NumberField } from "./number-field";

export function ProfitCalculator() {
  const [sellingPrice, setSellingPrice] = useState(29.99);
  const [productCost, setProductCost] = useState(10);
  const [shippingCost, setShippingCost] = useState(2);
  const [fbaFee, setFbaFee] = useState(4);
  const [referralRate, setReferralRate] = useState(15);

  const { referralFee, totalCost, profit, roi, margin } = useMemo(() => {
    const referralFeeCalc = (sellingPrice * referralRate) / 100;
    const totalCostCalc = productCost + shippingCost + fbaFee + referralFeeCalc;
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
        <NumberField label="FBA Fee ($)" value={fbaFee} onChange={setFbaFee} />
        <NumberField
          label="Referral Rate (%)"
          value={referralRate}
          onChange={setReferralRate}
        />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <MetricCard label="Referral Fee" value={`$${referralFee.toFixed(2)}`} />
        <MetricCard label="Total Cost" value={`$${totalCost.toFixed(2)}`} />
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
  );
}
