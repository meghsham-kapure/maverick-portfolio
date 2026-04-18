import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { PROJECTS } from "@/constants/portfolio";
import { cn } from "@/lib/utils";

const Projects = () => {
  const [active, setActive] = useState(PROJECTS[0].slug);
  const current = PROJECTS.find((p) => p.slug === active)!;

  return (
    <PageShell>
      <SectionHeader eyebrow="Projects" title="SYSTEMS, ARCHITECTURE & REAL WORK" />

      <div className="grid lg:grid-cols-2 gap-8">
        {/* List */}
        <div className="space-y-3">
          {PROJECTS.map((p) => {
            const isActive = p.slug === active;
            return (
              <button
                key={p.slug}
                onClick={() => setActive(p.slug)}
                className={cn(
                  "w-full text-left rounded-2xl p-5 border transition-all",
                  isActive
                    ? "bg-card/80 border-accent/50 shadow-glow"
                    : "bg-card/30 border-border/60 hover:border-accent/30 hover:bg-card/50"
                )}
              >
                <h3 className={cn("text-lg font-bold transition-colors", isActive ? "text-foreground" : "text-muted-foreground")}>
                  {p.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">{p.tagline}</p>
              </button>
            );
          })}
        </div>

        {/* Detail */}
        <div className="lg:sticky lg:top-32 self-start">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="info-card"
            >
              <h3 className="text-2xl font-bold">{current.name}</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">{current.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {current.tags.map((t) => (
                  <span key={t} className="tag-chip">{t}</span>
                ))}
              </div>
              {current.demo && (
                <a
                  href={current.demo}
                  className="inline-flex items-center gap-2 mt-8 px-5 py-2.5 rounded-full bg-card border border-border hover:border-accent text-sm font-medium transition-colors"
                >
                  <i className="bi bi-box-arrow-up-right" />
                  Live Demo
                </a>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </PageShell>
  );
};

export default Projects;
