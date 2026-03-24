type MetricCardProps = {
  label: string;
  value: string;
  highlight?: boolean;
};

export function MetricCard({
  label,
  value,
  highlight = false,
}: MetricCardProps) {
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
