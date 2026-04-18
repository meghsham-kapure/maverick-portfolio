import { ReactNode } from "react";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="pt-28 pb-10 px-4 flex-grow">
      <div className="max-w-[1200px] mx-auto">{children}</div>
    </main>
  );
}

export function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10">
      <div className="section-eyebrow">{eyebrow}</div>
      <h1 className="section-title">{title}</h1>
    </div>
  );
}
