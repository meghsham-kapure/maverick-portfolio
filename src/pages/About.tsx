import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { ABOUT, STATS, SKILLS, TECH_STACK, INTERESTS, TESTIMONIALS } from "@/constants/about";
import { CONTACT } from "@/constants/contact";
import { SITE } from "@/constants/site";
import { HERO } from "@/constants/home";
import profile from "@/assets/profile.jpg";

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toString());

  useEffect(() => {
    if (!inView) return;
    const ctrl = animate(count, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1] });
    return () => ctrl.stop();
  }, [inView, to, count]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

function ageInYears(d: Date) {
  const ms = Date.now() - d.getTime();
  return (ms / (1000 * 60 * 60 * 24 * 365.25)).toFixed(6);
}

const About = () => {
  const loop = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <PageShell>
      <SectionHeader eyebrow="About" title="MORE ABOUT ME" />

      {/* Bio + photo */}
      <div className="grid lg:grid-cols-[420px_1fr] gap-10 items-start">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <div className="rounded-3xl overflow-hidden border border-border bg-card aspect-[4/5] grayscale hover:grayscale-0 transition-all duration-700">
            <img src={profile} alt={SITE.name} className="w-full h-full object-cover" />
          </div>
        </motion.div>

        <motion.div variants={stagger(0.05)} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-bold text-accent leading-tight">
            Driven by curiosity and clean design, creating impactful software.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-6 text-muted-foreground">
            I Write, Test, Commit... and debug (more than I'd like to admit 😅)
          </motion.p>
          {ABOUT.paragraphs.map((para, idx) => {
            let highlightedText = para;
            Object.entries(ABOUT.highlights).forEach(([key, value]) => {
              highlightedText = highlightedText.replace(
                `{${key}}`,
                `<span class="text-accent font-semibold">${value}</span>`
              );
            });
            return (
              <motion.p
                key={idx}
                variants={fadeUp}
                className="mt-4 text-muted-foreground leading-relaxed"
                dangerouslySetInnerHTML={{ __html: highlightedText }}
              />
            );
          })}

          {/* Info grid */}
          <div className="mt-8 grid sm:grid-cols-2 gap-x-10 gap-y-4 text-sm">
            {[
            // reoder this
              { icon: "bi-mortarboard", label: "Role", value: HERO.role },
              { icon: "bi-mortarboard-fill", label: "Degree", value: "Bachelor of Computer Engineering" },
              { icon: "bi-graph-up", label: "Experience", value: "1+ year" },
              { icon: "bi-trophy", label: "Achievement", value: "District-level Chess Title" },
              { icon: "bi-geo-alt", label: "Location", value: "Pune, Maharashtra" },
              { icon: "bi-translate", label: "Languages", value: "English, Hindi, Marathi" },
              { icon: "bi-journal-text", label: "Research", value: "Published · E-Commerce & KNN" },
              { icon: "bi-controller", label: "Beyond Code", value: " Chess, Gaming, Travel" },
              { icon: "bi-laptop", label: "Open To", value: "Full-time · Remote · Hybrid" },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-2">
                <i className={`bi ${row.icon} text-accent`} />
                <span className="font-semibold shrink-0">{row.label}:</span>
                <span className="text-muted-foreground break-words">{row.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>



      {/* Skills */}
      <div className="mt-24">
        <div className="section-eyebrow">Skills</div>
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-6 grid md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {SKILLS.map((group) => (
            <motion.div key={group.category} variants={fadeUp} className="info-card">
              <div className="flex items-center gap-2 mb-5">
                <span className="h-4 w-1 rounded-full bg-accent" />
                <h3 className="text-xs font-mono tracking-widest text-muted-foreground">{group.category.toUpperCase()}</h3>
              </div>
              <div className="space-y-4">
                {group.items.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span>{s.name}</span>
                      <span className="text-muted-foreground text-xs">{s.level}%</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full bg-gradient-to-r from-accent to-[hsl(var(--accent-glow))]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

       {/* Technical Footprint */}
      <div className="mt-24">
        <div className="section-eyebrow">Technical Footprint</div>
        <motion.div
          variants={stagger(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {STATS.map((s) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="info-card text-center"
            >
              <div className="size-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3 text-accent">
                <i className={`bi ${s.icon} text-xl`} />
              </div>
              <div className="text-3xl md:text-4xl font-extrabold tracking-tight leading-none">
                <Counter to={s.value} />
                {s.suffix && <span>{s.suffix}</span>}
              </div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Hands-on tech stack */}
      <div className="mt-24">
        <div className="section-eyebrow">Hands-On</div>
        <motion.div
          variants={stagger(0.02)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {TECH_STACK.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              whileHover={{ y: -3, scale: 1.04 }}
              className="flex items-center gap-2 px-3 py-2 rounded-full bg-card/60 border border-border/60 hover:border-accent/40 transition-colors"
            >
              <i className={`bi ${t.icon}`} style={{ color: t.color }} />
              <span className="text-sm">{t.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Interests */}
      <div className="mt-24">
        <div className="section-eyebrow">Interests</div>
        <motion.div
          variants={stagger(0.04)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {INTERESTS.map((it) => (
            <motion.div
              key={it.title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="info-card flex items-center gap-3"
            >
              <span className="size-10 rounded-lg bg-muted flex items-center justify-center" style={{ color: it.color }}>
                <i className={`bi ${it.icon} text-lg`} />
              </span>
              <span className="font-semibold text-sm">{it.title}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Recognition marquee */}
      <div className="mt-24">
        <div className="section-eyebrow">Recognition</div>
        <div className="mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div className="marquee-track flex gap-4 w-max">
            {loop.map((r, i) => (
              <article
                key={i}
                className="w-[320px] shrink-0 info-card"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="size-10 rounded-full bg-accent/20 text-accent flex items-center justify-center font-semibold">
                    {r.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{r.name}</div>
                    <div className="text-xs text-muted-foreground">{r.role}</div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">"{r.text}"</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
};

export default About;
