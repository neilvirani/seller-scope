type NumberFieldProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
};

export function NumberField({
  label,
  value,
  onChange,
}: NumberFieldProps) {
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
