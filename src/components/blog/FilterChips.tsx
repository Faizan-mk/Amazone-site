"use client";

type Option = { value: string; label: string };

type Props = {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  label: string;
};

/** Row of toggle buttons used to filter guides by category. */
export function FilterChips({ options, value, onChange, label }: Props) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const pressed = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={pressed}
            onClick={() => onChange(o.value)}
            className={`min-h-11 cursor-pointer rounded-full border-[1.5px] px-4 text-sm font-extrabold transition-colors duration-200 ${
              pressed ? "border-green bg-green text-white" : "border-line bg-white text-ink hover:border-green"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
