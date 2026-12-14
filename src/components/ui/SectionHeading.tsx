import type { ReactNode } from "react";

type Props = {
  title: string;
  subtitle?: string;
  id?: string;
  action?: ReactNode;
  center?: boolean;
  as?: "h1" | "h2";
};

export function SectionHeading({ title, subtitle, id, action, center = false, as: Tag = "h2" }: Props) {
  return (
    <div data-reveal className={`mb-7 flex flex-wrap items-end gap-4 ${center ? "justify-center text-center" : "justify-between"}`}>
      <div>
        <Tag id={id} className="font-serif text-[clamp(2.1rem,4vw,2.9rem)] leading-[1.05] text-green">
          {title}
        </Tag>
        {subtitle && <p className="mt-2 text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
