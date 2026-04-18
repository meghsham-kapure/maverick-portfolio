import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "@/lib/theme-provider";
import { SITE, NAV } from "@/constants/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (to: string) => location.pathname === to;

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 pt-4 inset-x-0 z-50 px-4"
    >
      {/* Feathered blur backdrop for content scrolling underneath */}
      <div className="absolute inset-0 -bottom-16 -z-10 pointer-events-none bg-background/60 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_50%,transparent)]" />
      <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="size-12 rounded-2xl bg-card border border-border flex items-center justify-center font-bold text-foreground hover:border-accent/50 transition-colors"
          aria-label="Home"
        >
          <span className="font-mono tracking-tighter">{SITE.initials}</span>
        </Link>

        {/* Center pill nav */}
        <nav className="hidden md:flex items-center gap-1 glass rounded-full px-2 py-1.5 shadow-elevated">
          {NAV.items.map((item) => {
            const active = isActive(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={cn(
                  "relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors",
                  active ? "text-accent-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-accent shadow-glow"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </NavLink>
            );
          })}


          {/* Theme toggle inside pill */}
          <div className="mx-1 h-5 w-px bg-border" />
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="size-8 rounded-full hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.i
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={cn("bi text-sm", theme === "dark" ? "bi-sun" : "bi-moon")}
              />
            </AnimatePresence>
          </button>

          {/* Contact pill */}
          <NavLink
            to="/contact"
            className={cn(
              "relative ml-1 px-4 py-1.5 text-sm font-medium rounded-full transition-colors",
              isActive("/contact") ? "text-accent-foreground" : "text-foreground hover:text-foreground"
            )}
          >
            {isActive("/contact") && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 rounded-full bg-accent shadow-glow"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative">{NAV.cta}</span>
          </NavLink>
        </nav>

        {/* Mobile right side */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="size-10 rounded-xl bg-card border border-border flex items-center justify-center"
          >
            <i className={cn("bi", theme === "dark" ? "bi-sun" : "bi-moon")} />
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="size-10 rounded-xl bg-card border border-border flex items-center justify-center"
          >
            <i className={cn("bi", mobileOpen ? "bi-x-lg" : "bi-list")} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-3 max-w-[1200px] mx-auto glass rounded-2xl p-3 shadow-elevated"
          >
            <div className="flex flex-col gap-1">
              {[...NAV.items, { label: NAV.cta, to: "/contact" }].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                      isActive
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
