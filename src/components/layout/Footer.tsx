import { FOOTER, SITE } from "@/constants/site";

export function Footer() {
  return (
    <footer className="py-10 px-4 mt-20">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between text-xs text-muted-foreground font-mono">
        <div className="flex items-center gap-2">
          <span>{FOOTER.text}</span>
          <span className="inline-flex items-center justify-center size-5 rounded bg-accent/20 text-accent">
            <i className="bi bi-cup-hot" />
          </span>
          <span>dev.supermaverick</span>
        </div>
      </div>
    </footer>
  );
}
