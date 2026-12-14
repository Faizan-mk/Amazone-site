import type { ReactNode } from "react";
import { LightbulbIcon, RulerIcon } from "@/components/icons/Icons";

type Props = { title?: string; children: ReactNode; type?: "tip" | "measure" };

/** Highlighted callout box for tips and measuring notes inside articles. */
export function Tip({ title, children, type = "tip" }: Props) {
  const isMeasure = type === "measure";
  return (
    <div className={`not-prose my-8 rounded-3xl p-6 ${isMeasure ? "bg-green-soft" : "bg-gold-soft"}`}>
      <p className="mb-2 flex items-center gap-2 font-extrabold text-green">
        {isMeasure ? <RulerIcon size={20} /> : <LightbulbIcon size={20} />}
        {title ?? (isMeasure ? "Measure first" : "Quick tip")}
      </p>
      <div className="text-[17px] leading-relaxed text-ink [&>p+p]:mt-3">{children}</div>
    </div>
  );
}
