import { motion } from "framer-motion";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { EDUCATION, EXPERIENCES } from "@/constants/resume";
import { HERO } from "@/constants/home";
import { CONTACT } from "@/constants/contact";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const Resume = () => {
  return (
    <PageShell>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
        <div>
          <div className="section-eyebrow">Resume</div>
          <h1 className="section-title">CHECK MY RESUME</h1>
        </div>
        <a
          href="https://drive.google.com/drive/folders/1zQbwEybciZgCXJxsmVau-Li4dRJeFjvl?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-foreground font-semibold hover:shadow-glow transition-all mb-2"
        >
          <i className="bi bi-download" />
          Download Resume
        </a>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left column: Summary + Education */}
        <motion.div variants={stagger(0.05)} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <motion.h2 variants={fadeUp} className="text-2xl font-bold mb-6">
            Summary
          </motion.h2>

          <motion.div variants={fadeUp} className="border-l-2 border-border pl-6 pb-10 relative">
            <span className="absolute -left-[7px] top-1 size-3 rounded-full bg-accent" />
            <h3 className="text-lg font-bold text-accent uppercase tracking-wide">{HERO.name}</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{HERO.tagline}</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <i className="bi bi-geo-alt text-accent" /> Ratnagiri, MH, IN
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <i className="bi bi-phone text-accent" /> {CONTACT.phone}
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <i className="bi bi-envelope text-accent" /> {CONTACT.email}
              </li>
            </ul>
          </motion.div>

          <motion.h2 variants={fadeUp} className="text-2xl font-bold mb-6">
            Education
          </motion.h2>
          <div className="border-l-2 border-border pl-6 space-y-10">
            {EDUCATION.map((e) => (
              <motion.div key={e.title} variants={fadeUp} className="relative">
                <span className="absolute -left-[31px] top-1 size-3 rounded-full bg-accent" />
                <h3 className="text-base font-bold text-accent uppercase tracking-wide">{e.title}</h3>
                <span className="inline-block mt-2 px-3 py-1 rounded-md bg-muted text-xs font-mono">{e.period}</span>
                <p className="mt-3 text-sm text-muted-foreground">{e.org}</p>
                {e.details.map((d) => (
                  <p key={d} className="mt-2 text-sm">
                    {d.split(":").map((part, idx) =>
                      idx === 0 && d.includes(":") ? (
                        <span key={idx} className="font-semibold">{part}:</span>
                      ) : (
                        <span key={idx} className="text-muted-foreground">{part}</span>
                      )
                    )}
                  </p>
                ))}
                {e.courses && (
                  <div className="mt-4">
                    <p className="text-sm font-semibold mb-2">Relevant Coursework:</p>
                    <div className="flex flex-wrap gap-2">
                      {e.courses.map((c) => (
                        <span key={c} className="px-3 py-1 rounded-md bg-muted text-xs">{c}</span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right column: Experience */}
        <motion.div variants={stagger(0.05)} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <motion.h2 variants={fadeUp} className="text-2xl font-bold mb-6">
            Professional Experience
          </motion.h2>

          {EXPERIENCES.map((exp) => (
            <motion.div key={exp.role} variants={fadeUp} className="border-l-2 border-border pl-6 relative mb-16 last:mb-0">
              <span className="absolute -left-[7px] top-1 size-3 rounded-full bg-accent" />
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base font-bold text-accent uppercase tracking-wide">{exp.role}</h3>
                {exp.active && (
                  <span className="size-3 rounded-full bg-[hsl(var(--success))] shadow-[0_0_10px_hsl(var(--success))]" />
                )}
              </div>
              <span className="inline-block mt-2 px-3 py-1 rounded-md bg-muted text-xs font-mono">{exp.period}</span>
              <p className="mt-3 text-sm text-muted-foreground">{exp.org}</p>

              <ul className="mt-6 space-y-4">
                {exp.bullets.map((b, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <i className={`bi ${b.icon} text-accent shrink-0 mt-0.5`} />
                    <span className="text-muted-foreground leading-relaxed">{b.text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-start gap-3 flex-wrap">
                {/* <span className="text-sm text-muted-foreground mt-2">I use:</span> */}
                {exp.tools.map((t) => (
                  <span key={t.name} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/60 border border-border/60 text-sm">
                    <i className={`bi ${t.icon} text-accent`} /> {t.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </PageShell>
  );
};

export default Resume;
