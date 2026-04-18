import { PageShell } from "@/components/layout/PageShell";
import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/motion";
import {
  USES_HEADER,
  HARDWARE_SECTION,
  HARDWARE_ITEMS,
  SOFTWARE_SECTION,
  SOFTWARE_ITEMS,
  INTEGRATIONS_SECTION,
  INTEGRATIONS_ITEMS,
  type HardwareItem,
} from "@/constants/uses";

const Section = ({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={stagger(0.1)}
    className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-32"
  >
    <motion.div variants={fadeUp} className="lg:col-span-4 flex flex-col items-start lg:sticky lg:top-32 h-fit">
      <div className="text-[10px] font-mono text-accent tracking-widest uppercase mb-4 border-b border-accent/30 pb-2 inline-block">
        {eyebrow}
      </div>
      <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-6 leading-none">
        {title}
      </h2>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </motion.div>
    <motion.div variants={fadeUp} className="lg:col-span-8">
      {children}
    </motion.div>
  </motion.div>
);

const GLOW_INTENSITIES = [0.14, 0.12, 0.16, 0.13, 0.15];

type ToolItem = {
  name: string;
  initials: string;
  description: string;
  image?: string;
};

const HardwareCard = ({ item, index }: { item: HardwareItem; index: number }) => {
  const glowIntensity = GLOW_INTENSITIES[index % GLOW_INTENSITIES.length];
  return (
    <motion.div
      variants={fadeUp}
      className="relative rounded-[2rem] overflow-hidden bg-card shadow-2xl flex flex-col group h-[380px] border border-border/60"
    >
      {/* Radial Background Glow */}
      <div
        className="absolute inset-0 opacity-50 transition-opacity duration-700 group-hover:opacity-80"
        style={{ background: `radial-gradient(circle at center 35%, hsl(var(--accent) / ${glowIntensity}) 0%, transparent 65%)` }}
      />

      {/* Floating Abstract Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-60">
        <svg className="absolute top-10 left-6 w-8 h-8 text-accent drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="12">
          <path d="M 10 50 Q 25 10 45 50 T 80 50" strokeLinecap="round" />
        </svg>
        <svg className="absolute top-24 right-8 w-6 h-6 text-muted-foreground/40 drop-shadow-xl" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="16">
          <path d="M 20 80 A 40 40 0 0 1 80 20" strokeLinecap="round" />
        </svg>
        <svg className="absolute bottom-[40%] left-8 w-8 h-8 text-muted-foreground/40 drop-shadow-xl" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="16">
          <path d="M 20 80 A 40 40 0 0 1 80 20" strokeLinecap="round" />
        </svg>
        <svg className="absolute bottom-[45%] right-6 w-10 h-10 text-accent drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="10">
          <path d="M 10 50 Q 25 20 45 50 T 80 50" strokeLinecap="round" />
        </svg>
      </div>

      {/* Image Area */}
      <div className="relative h-[200px] w-full flex items-center justify-center p-6 z-10 mt-4">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-contain relative z-10 drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 ease-out"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-muted/40 flex items-center justify-center">
             <i className="bi bi-laptop text-4xl text-muted-foreground/60" />
          </div>
        )}
      </div>

      {/* Bottom Details Panel */}
      <div className="relative flex-1 bg-surface-elevated rounded-t-3xl p-6 flex flex-col z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.4)]">
        <div className="flex flex-col gap-4 h-full">
          {/* Title */}
          <h3 className="font-bold text-[15px] text-foreground leading-tight uppercase break-words">{item.name}</h3>

          {/* Divider */}
          <div className="w-full h-[2px] bg-accent/80 shrink-0 rounded-full"></div>

          {/* Purpose */}
          <div className="flex flex-col">
             <span className="text-[10px] text-muted-foreground line-clamp-3 leading-relaxed">{item.purpose || "High performance gear for optimal productivity."}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const SoftwareCard = ({ item }: { item: ToolItem }) => {
  return (
    <motion.div
      variants={fadeUp}
      title={`${item.name} — ${item.description}`}
      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-card border border-border/60 flex items-center justify-center hover:border-accent/35 transition-all hover:bg-accent/5 group shadow-xl"
    >
      {item.image ? (
        <img
          src={item.image}
          alt={item.name}
          className="w-8 h-8 sm:w-10 sm:h-10 rounded-md object-contain group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300"
        />
      ) : (
        <span className="font-mono text-base font-bold text-muted-foreground group-hover:text-foreground transition-colors group-hover:scale-110 group-hover:-translate-y-1 duration-300">
          {item.initials}
        </span>
      )}
    </motion.div>
  );
};

const Arsenal = () => {
  return (
    <PageShell>
      <div className="max-w-6xl mx-auto py-10 md:py-20">

        {/* Header Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger(0.1)}
          className="flex flex-col lg:flex-row items-start lg:items-end gap-8 lg:gap-16 mb-32"
        >
          <motion.div variants={fadeUp} className="flex flex-col items-start shrink-0">
            <div className="text-[10px] font-mono text-accent tracking-widest uppercase mb-4 border-b border-accent/30 pb-2 inline-block">
              {USES_HEADER.eyebrow}
            </div>
            <h1 className="text-6xl md:text-[8rem] font-black uppercase tracking-tighter leading-none mb-0 lg:-mb-2">
              {USES_HEADER.title}
            </h1>
          </motion.div>
          <motion.div variants={fadeUp} className="flex items-center lg:pb-6">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl border-l border-white/10 pl-6 lg:pl-10">
              {USES_HEADER.description}
            </p>
          </motion.div>
        </motion.div>

        {/* Hardware Section */}
        <Section
          eyebrow={HARDWARE_SECTION.eyebrow}
          title={HARDWARE_SECTION.title}
          description={HARDWARE_SECTION.description}
        >
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {HARDWARE_ITEMS.map((item, i) => (
              <HardwareCard key={item.name} item={item} index={i} />
            ))}
          </div>
        </Section>

        {/* Software Section */}
        <Section
          eyebrow={SOFTWARE_SECTION.eyebrow}
          title={SOFTWARE_SECTION.title}
          description={SOFTWARE_SECTION.description}
        >
          <div className="flex flex-wrap gap-4 md:gap-6">
            {SOFTWARE_ITEMS.map((item) => (
              <SoftwareCard key={item.name} item={item} />
            ))}
          </div>
        </Section>

        {/* Integrations Section */}
        <Section
          eyebrow={INTEGRATIONS_SECTION.eyebrow}
          title={INTEGRATIONS_SECTION.title}
          description={INTEGRATIONS_SECTION.description}
        >
          <div className="flex flex-wrap gap-4 md:gap-6">
            {INTEGRATIONS_ITEMS.map((item) => (
              <SoftwareCard key={item.name} item={item} />
            ))}
          </div>
        </Section>

      </div>
    </PageShell>
  );
};

export default Arsenal;
