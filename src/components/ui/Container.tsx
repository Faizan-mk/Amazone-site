import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string; narrow?: boolean };

/** Centers content with the site's max width and side padding. */
export function Container({ children, className = "", narrow = false }: Props) {
  return (
    <div className={`mx-auto w-full px-5 ${narrow ? "max-w-3xl" : "max-w-[1240px]"} ${className}`}>
      {children}
    </div>
  );
}
