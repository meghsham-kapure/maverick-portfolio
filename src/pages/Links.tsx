import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PageShell } from "@/components/layout/PageShell";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { LINKS_ABOUT, LINKS_HEADER, LINKS_LOCATION, SOCIAL_CARDS } from "@/constants/links";
import { SITE } from "@/constants/site";

function LiveTime() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }));
      setDate(now.toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", weekday: 'short', day: 'numeric', month: 'short' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <div className="text-base font-bold text-foreground">{time}</div>
      <div className="text-xs text-muted-foreground mt-0.5">{date}</div>
    </div>
  );
}

const Links = () => {
  return (
    <PageShell>
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          animate="visible"
          className="text-center mb-8"
        >
          <motion.div variants={fadeUp} className="font-mono text-xs font-bold text-accent tracking-widest uppercase mb-2">
            {LINKS_HEADER.eyebrow}
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
            {LINKS_HEADER.title}
          </motion.h1>
          <motion.p variants={fadeUp} className="text-muted-foreground text-sm">
            {LINKS_HEADER.subtitle}
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger(0.05)}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {/* Combined About & Location Card */}
          <motion.div variants={fadeUp} className="md:col-span-2 lg:col-span-4 info-card flex flex-col lg:flex-row gap-6 p-5">
            {/* Left Side: About & Location */}
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-3">
                <div className="size-12 rounded-full border border-border bg-card flex items-center justify-center font-bold text-foreground text-sm shrink-0">
                  {SITE.initials}
                </div>
                <div>
                  <h2 className="text-lg font-bold leading-tight">{LINKS_ABOUT.name}</h2>
                  <div className="text-xs text-muted-foreground flex items-center gap-1.5 mt-1">
                    <i className="bi bi-geo-alt-fill text-accent" />
                    {LINKS_LOCATION.title}
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-lg">
                {LINKS_ABOUT.description}
              </p>
            </div>

            {/* Right Side: Status Grid */}
            <div className="flex-1 grid grid-cols-2 gap-3 lg:border-l lg:border-border/50 lg:pl-6">
              <div className="col-span-2 p-3 rounded-2xl bg-card/40 border border-border/50 flex justify-between items-center">
                <div>
                  <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-1">TIMEZONE</div>
                  <div className="text-sm font-bold">{LINKS_LOCATION.timezone}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{LINKS_LOCATION.gmt}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-1">LOCAL TIME</div>
                  <LiveTime />
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-card/40 border border-border/50">
                <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-1">STATUS</div>
                <div className="text-sm font-bold">{LINKS_LOCATION.status}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{LINKS_LOCATION.statusSub}</div>
              </div>

              <div className="p-3 rounded-2xl bg-card/40 border border-border/50">
                <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-1">OPEN TO</div>
                <div className="text-sm font-bold text-accent">{LINKS_LOCATION.openTo}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{LINKS_LOCATION.openToSub}</div>
              </div>
            </div>
          </motion.div>

          {/* Social Cards */}
          {SOCIAL_CARDS.map((social) => (
            <motion.div key={social.platform} variants={fadeUp} className="info-card flex flex-col p-5 group">
              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold font-mono tracking-widest uppercase mb-3 w-fit border ${social.color}`}>
                <i className={`bi ${social.icon} text-[11px]`} />
                {social.platform}
              </div>

              <h2 className="text-base font-bold mb-1">{social.handle}</h2>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">
                {social.description}
              </p>

              <div className="flex items-center justify-between mt-auto">

                <a href={social.url} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full bg-card/40 border border-border/60 hover:border-accent/50 text-xs font-mono transition-colors">
                  Visit &rarr;
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </PageShell>
  );
};

export default Links;
