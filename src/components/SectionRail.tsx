import type { ReactNode } from "react";

type SectionRailProps = {
  id: string;
  title: string;
  deck: string;
  railExtra?: ReactNode;
  children: ReactNode;
};

export default function SectionRail({
  id,
  title,
  deck,
  railExtra,
  children,
}: SectionRailProps) {
  return (
    <div className="shell lg:grid lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-3">
        <h2
          id={`${id}-title`}
          className="font-serif text-[clamp(1.5rem,1.15rem+1vw,2rem)] font-semibold leading-[1.15] tracking-[-0.01em] text-ink"
        >
          {title}
        </h2>
        <p className="mt-3 max-w-[30ch] font-sans text-[1rem] leading-[1.5] text-ink-muted">
          {deck}
        </p>
        {railExtra}
      </div>

      <div className="mt-6 lg:col-span-8 lg:col-start-5 lg:mt-0">
        {children}
      </div>
    </div>
  );
}
