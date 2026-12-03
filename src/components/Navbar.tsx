import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, Sparkles, MapPin } from "lucide-react";
import { NAV, SITE } from "../data";
import { LotusMark, EASE, Marquee } from "./ui";
import { cn } from "../utils/cn";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Announcement ribbon */}
      <div className="fixed inset-x-0 top-0 z-[60] h-8 bg-gradient-to-r from-maroon via-crimson to-saffron text-ivory">
        <Marquee
          items={[
            "Vijayadasami Admissions Open — Limited Seats",
            "Book Your Free Trial Class Today",
            `Call ${SITE.phone}`,
            "Bharatanatyam · Vocal · Veena · Violin · Arts",
          ]}
          className="flex h-8 items-center text-[11px] font-semibold tracking-[0.18em] uppercase [&_span]:px-4 [&_span]:text-[11px] [&_svg]:h-3 [&_svg]:w-3"
        />
      </div>

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
        className={cn(
          "fixed inset-x-0 top-8 z-50 transition-all duration-500",
          scrolled
            ? "bg-ivory/85 shadow-[0_10px_40px_-18px_rgba(69,16,22,0.35)] backdrop-blur-xl"
            : "bg-ivory/40 backdrop-blur-sm"
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 md:px-8"
        >
          {/* Brand */}
          <Link to="/" className="group flex items-center gap-3" aria-label="Sai Nrityam Academy — Home">
            <span className="grid h-11 w-11 place-items-center">
              <img src="logo.png" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl font-bold tracking-tight text-ink md:text-2xl">
                Sai <span className="text-crimson">Nrityam</span>
              </span>
              <span className="text-[9px] font-bold tracking-[0.32em] text-maroon/70 uppercase">
                Academy · Thanjavur
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    cn(
                      "relative rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition-colors duration-300",
                      isActive ? "text-crimson" : "text-ink/70 hover:text-maroon"
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-dot"
                          className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gradient-to-r from-crimson to-saffron"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <a
              href={SITE.phoneHref}
              className="hidden items-center gap-2 rounded-full border border-maroon/20 px-4 py-2 text-xs font-bold tracking-wide text-maroon transition-colors hover:border-crimson hover:text-crimson xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" />
              {SITE.phone}
            </a>
            <Link
              to="/contact"
              className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-crimson to-saffron px-5 py-2.5 text-xs font-bold tracking-[0.14em] text-ivory uppercase shadow-lg shadow-crimson/30 transition-all duration-300 hover:scale-[1.05] hover:shadow-crimson/50 sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Admissions Open
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-maroon/20 text-maroon transition-colors hover:border-crimson hover:text-crimson lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[70] flex flex-col bg-deeproot"
            role="dialog"
            aria-modal="true"
          >
            <div className="kolam-light absolute inset-0" aria-hidden="true" />
            <div
              className="absolute -bottom-32 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-crimson/30 blur-[120px]"
              aria-hidden="true"
            />
            <div className="relative flex items-center justify-between px-5 py-6">
              <span className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-crimson to-saffron text-ivory">
                  <LotusMark className="h-6 w-6" />
                </span>
                <span className="font-display text-xl font-bold text-ivory">
                  Sai <span className="text-amberglow">Nrityam</span>
                </span>
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-amberglow hover:text-amberglow"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="relative flex flex-1 flex-col justify-center px-8">
              <ul className="flex flex-col gap-2">
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, x: -32 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.07, duration: 0.6, ease: EASE }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === "/"}
                      className={({ isActive }) =>
                        cn(
                          "group flex items-baseline gap-4 py-2",
                          isActive ? "text-amberglow" : "text-ivory"
                        )
                      }
                    >
                      <span className="font-display text-sm text-amberglow/70 italic">
                        0{i + 1}
                      </span>
                      <span className="font-display text-5xl font-semibold transition-transform duration-300 group-hover:translate-x-2 sm:text-6xl">
                        {item.label}
                      </span>
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6, ease: EASE }}
              className="relative flex flex-col gap-3 border-t border-ivory/15 px-8 py-6 text-sm text-ivory/70"
            >
              <a href={SITE.phoneHref} className="flex items-center gap-3 transition-colors hover:text-amberglow">
                <Phone className="h-4 w-4 text-amberglow" /> {SITE.phone}
              </a>
              <span className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-amberglow" /> {SITE.address}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
