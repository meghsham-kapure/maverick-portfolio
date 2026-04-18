import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { PageShell } from "@/components/layout/PageShell";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { HERO } from "@/constants/home";

const Home = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [typedRole, setTypedRole] = useState('');
  const [showTaglineOutput, setShowTaglineOutput] = useState(false);
  const [showSplash, setShowSplash] = useState(() => {
    return sessionStorage.getItem('splash_shown') !== 'true';
  });

  useEffect(() => {
    if (showSplash) {
      const timer = setTimeout(() => {
        setShowSplash(false);
        sessionStorage.setItem('splash_shown', 'true');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showSplash]);

  useEffect(() => {
    if (showSplash) return;
    const showTimer = setTimeout(() => setShowNotification(true), 600);
    const hideTimer = setTimeout(() => setShowNotification(false), 5600);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [showSplash]);

  useEffect(() => {
    if (showSplash) return;

    setTypedRole('');
    setShowTaglineOutput(false);
    let index = 0;
    const typeTimer = window.setInterval(() => {
      index += 1;
      setTypedRole(HERO.role.slice(0, index));

      if (index >= HERO.role.length) {
        window.clearInterval(typeTimer);
        window.setTimeout(() => setShowTaglineOutput(true), 180);
      }
    }, 70);

    return () => window.clearInterval(typeTimer);
  }, [showSplash]);

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const formattedDate = yesterday.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              <img
                src="/logo.png"
                alt="Logo"
                className="w-48 h-48 md:w-64 md:h-64 object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <PageShell>
        <section className="relative min-h-[calc(100vh-160px)] flex items-center justify-center -mt-10">
          {/* background layers */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <img
              src="/logo.png"
              alt="Logo Background"
              className="w-full max-w-3xl object-contain opacity-[0.05] md:opacity-[0.08]"
            />
          </div>
          <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] z-0" />
          <div className="absolute inset-0 gradient-radial pointer-events-none z-0" />

          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            animate="visible"
            className="relative max-w-3xl mx-auto"
          >
            <div className="mx-auto w-full max-w-2xl rounded-2xl border border-border/70 bg-card/70 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.25)] overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2 border-b border-border/70 bg-background/70">
                <span className="size-2.5 rounded-full bg-red-500/80" />
                <span className="size-2.5 rounded-full bg-yellow-500/80" />
                <span className="size-2.5 rounded-full bg-green-500/80" />
                <span className="ml-3 text-[11px] font-mono text-muted-foreground">
                  portfolio-terminal
                </span>
              </div>

              <div className="p-5 md:p-6 text-left">
                <motion.h1
                  variants={fadeUp}
                  className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight"
                >
                  {HERO.name}
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  className="mt-4 font-mono text-accent text-lg"
                >
                  <span className="text-muted-foreground">$</span> whoami --role
                </motion.p>

                <motion.p
                  variants={fadeUp}
                  className="mt-2 font-mono text-accent text-lg"
                >
                  <span className="text-muted-foreground">&gt;</span> {typedRole}
                </motion.p>

                {showTaglineOutput && (
                  <motion.p
                    variants={fadeUp}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="mt-4 font-mono text-sm md:text-base text-muted-foreground leading-relaxed"
                  >
                    <span className="text-accent"></span> {HERO.tagline}
                  </motion.p>
                )}
              </div>
            </div>

            <motion.div variants={fadeUp} className="mt-6 flex items-center justify-center gap-3">
              {[
                { icon: 'bi-github', href: 'https://github.com/meghsham-kapure' },
                { icon: 'bi-linkedin', href: 'https://www.linkedin.com/in/meghsham-kapure' },
                { icon: 'bi-twitter-x', href: 'https://x.com/meghshambuilds' },
                { icon: 'bi-whatsapp', href: 'https://api.whatsapp.com/send/?phone=918055723688' },
                { icon: 'bi-pen-fill', href: 'https://hashnode.com/@meghsham' },
              ].map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  aria-label={s.icon}
                  className="size-11 rounded-full bg-card/60 border border-border/60 flex items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/50 transition-all"
                >
                  <i className={`bi ${s.icon}`} />
                </a>
              ))}
            </motion.div>
          </motion.div>
        </section>

        <AnimatePresence>
          {showNotification && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="fixed bottom-6 right-6 z-50 w-[320px]"
            >
              <div className="relative group">
                <button
                  onClick={() => setShowNotification(false)}
                  className="absolute -top-3 -right-3 size-8 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground z-10 hover:scale-110 transition-transform"
                  aria-label="Close notification"
                >
                  <i className="bi bi-x-lg text-xs" />
                </button>
                <Link
                  to="/blog"
                  onClick={() => setShowNotification(false)}
                  className="block text-left bg-background/80 backdrop-blur-xl border border-accent/30 shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-2xl p-4 hover:border-accent/60 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <i className="bi bi-bell-fill text-accent text-xs" />
                    <span className="font-mono text-[11px] tracking-widest text-foreground/70">
                      LATEST HERE
                    </span>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[hsl(var(--success))/0.15] text-[hsl(var(--success))] border border-[hsl(var(--success))/0.4]">
                      DONE
                    </span>
                  </div>
                  <div className="font-mono text-xs text-muted-foreground">{formattedDate}</div>
                  <div className="font-mono text-sm mt-1 group-hover:text-accent transition-colors">
                    Portfolio Migrated Successfully🎉
                  </div>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </PageShell>
    </>
  );
};

export default Home;
