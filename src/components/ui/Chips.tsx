const legendClass = "mb-1.5 block text-small text-inv-muted";

type ChipsProps<V extends string> = {
  name: string;
  legend: string;
  opciones: readonly { value: V; label: string }[];
  value: string;
  onChange: (value: V) => void;
};

export function Chips<V extends string>({ name, legend, opciones, value, onChange }: ChipsProps<V>) {
  return (
    <fieldset>
      <legend className={legendClass}>{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {opciones.map((o) => (
          <label key={o.value} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="peer sr-only"
            />
            <span className="inline-flex min-h-10 items-center rounded-full border border-inv-hairline px-3.5 text-small transition-colors duration-150 ease-ui peer-checked:border-inv-ink peer-checked:bg-inv-ink peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-inv-ink hover:border-inv-ink">
              {o.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
