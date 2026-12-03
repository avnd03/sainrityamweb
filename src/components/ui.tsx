import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, animate } from "framer-motion";
import { ChevronRight, Sparkle } from "lucide-react";
import { cn } from "../utils/cn";
import { trackEvent } from "../utils/analytics";

export const EASE = [0.22, 1, 0.36, 1] as const;

// ── Scroll reveal wrapper ─────────────────────────────────────────────────────
export function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ── Lotus brand mark ──────────────────────────────────────────────────────────
export function LotusMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g transform="translate(24 26)" fill="currentColor">
        <ellipse cy="-9" rx="4.6" ry="11.5" />
        <ellipse cy="-9" rx="4.6" ry="11.5" transform="rotate(35)" />
        <ellipse cy="-9" rx="4.6" ry="11.5" transform="rotate(-35)" />
        <ellipse cy="-9" rx="4.6" ry="11.5" transform="rotate(70)" />
        <ellipse cy="-9" rx="4.6" ry="11.5" transform="rotate(-70)" />
      </g>
      <circle cx="24" cy="38" r="3.4" fill="#f5a300" />
    </svg>
  );
}

// ── Rotating mandala ornament ─────────────────────────────────────────────────
export function Mandala({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" aria-hidden="true">
      <circle cx="100" cy="100" r="96" stroke="currentColor" strokeOpacity="0.4" />
      <circle cx="100" cy="100" r="80" stroke="currentColor" strokeDasharray="2 7" strokeOpacity="0.55" />
      <circle cx="100" cy="100" r="44" stroke="currentColor" strokeOpacity="0.5" />
      {Array.from({ length: 16 }).map((_, i) => (
        <ellipse
          key={i}
          cx="100"
          cy="62"
          rx="9"
          ry="30"
          stroke="currentColor"
          strokeOpacity="0.65"
          transform={`rotate(${i * 22.5} 100 100)`}
        />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <circle
          key={i}
          cx="100"
          cy="22"
          r="3"
          fill="currentColor"
          transform={`rotate(${i * 45 + 22.5} 100 100)`}
        />
      ))}
    </svg>
  );
}

// ── Temple-arch divider strip ─────────────────────────────────────────────────
export function ArchDivider({
  fill = "#fffbf3",
  className,
  flip = false,
}: {
  fill?: string;
  className?: string;
  flip?: boolean;
}) {
  const n = 24;
  let d = "M0 44 L0 26 ";
  for (let i = 0; i < n; i++) d += `Q ${i * 50 + 25} -10 ${(i + 1) * 50} 26 `;
  d += "L1200 44 Z";
  return (
    <svg
      viewBox="0 0 1200 44"
      preserveAspectRatio="none"
      className={cn("block h-8 w-full md:h-11", flip && "rotate-180", className)}
      aria-hidden="true"
    >
      <path d={d} fill={fill} />
    </svg>
  );
}

// ── Section eyebrow tag ───────────────────────────────────────────────────────
export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold tracking-[0.22em] uppercase",
        dark
          ? "border-amberglow/40 bg-white/5 text-amberglow"
          : "border-crimson/30 bg-crimson/5 text-crimson"
      )}
    >
      <Sparkle className="h-3 w-3" />
      {children}
    </span>
  );
}

// ── Section heading block ─────────────────────────────────────────────────────
export function SectionHeading({
  eyebrow,
  title,
  lead,
  dark = false,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  dark?: boolean;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <Reveal className={cn("flex flex-col gap-5", centered && "items-center text-center", className)}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "font-display text-4xl leading-[1.08] font-semibold text-balance md:text-5xl lg:text-[3.4rem]",
          dark ? "text-ivory" : "text-ink"
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed md:text-lg",
            dark ? "text-ivory/70" : "text-ink/65",
            centered && "mx-auto"
          )}
        >
          {lead}
        </p>
      )}
      <LotusDivider dark={dark} />
    </Reveal>
  );
}

export function LotusDivider({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)} aria-hidden="true">
      <span className={cn("h-px w-14", dark ? "bg-amberglow/50" : "bg-crimson/40")} />
      <LotusMark className={cn("h-5 w-5", dark ? "text-amberglow" : "text-crimson")} />
      <span className={cn("h-px w-14", dark ? "bg-amberglow/50" : "bg-crimson/40")} />
    </div>
  );
}

// ── Marquee ribbon ────────────────────────────────────────────────────────────
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={cn("overflow-hidden", className)} aria-hidden="true">
      <div className="animate-marquee flex w-max items-center">
        {row.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="px-6 font-display text-lg font-medium tracking-wide whitespace-nowrap md:px-10 md:text-xl">
              {item}
            </span>
            <LotusMark className="h-4 w-4 opacity-70" />
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Arch-framed image ─────────────────────────────────────────────────────────
export function ArchImage({
  src,
  alt,
  className,
  imgClassName,
  ring = true,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  ring?: boolean;
}) {
  return (
    <div className={cn("arch overflow-hidden", ring && "ring-1 ring-maroon/20", className)}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={cn("h-full w-full object-cover", imgClassName)}
      />
    </div>
  );
}

// ── Animated counter stat ─────────────────────────────────────────────────────
export function Counter({
  value,
  suffix = "",
  label,
  dark = true,
}: {
  value: number;
  suffix?: string;
  label: string;
  dark?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-2 text-center">
      <span
        className={cn(
          "font-display text-5xl font-semibold md:text-6xl",
          dark ? "text-goldrush" : "text-rangoli"
        )}
      >
        {n.toLocaleString("en-IN")}
        {suffix}
      </span>
      <span
        className={cn(
          "text-[11px] font-semibold tracking-[0.25em] uppercase",
          dark ? "text-ivory/60" : "text-ink/55"
        )}
      >
        {label}
      </span>
    </div>
  );
}

// ── Inner page hero ───────────────────────────────────────────────────────────
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  devanagari,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  crumbs: { label: string; to: string }[];
  devanagari?: string;
}) {
  return (
    <header className="relative overflow-hidden bg-deeproot">
      <div className="kolam-light absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-crimson/30 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-[-12%] h-[26rem] w-[26rem] rounded-full bg-saffron/20 blur-[110px]"
        aria-hidden="true"
      />
      <Mandala
        className="animate-spin-slower absolute top-1/2 -right-24 h-96 w-96 -translate-y-1/2 text-amberglow/40 md:right-0"
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-40 pb-24 md:px-8 md:pt-44 md:pb-28">
        <motion.nav
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-ivory/60 uppercase"
        >
          {crumbs.map((c, i) => (
            <span key={c.to + c.label} className="flex items-center gap-2">
              {i > 0 && <ChevronRight className="h-3 w-3 text-amberglow/70" />}
              {i === crumbs.length - 1 ? (
                <span className="text-amberglow">{c.label}</span>
              ) : (
                <Link to={c.to} className="transition-colors hover:text-amberglow">
                  {c.label}
                </Link>
              )}
            </span>
          ))}
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: EASE }}
          className="max-w-3xl"
        >
          <Eyebrow dark>{eyebrow}</Eyebrow>
          {devanagari && (
            <p className="font-dev mt-6 text-xl text-amberglow/85 italic md:text-2xl">{devanagari}</p>
          )}
          <h1 className="font-display mt-3 text-5xl leading-[1.05] font-semibold text-balance text-ivory md:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/70 md:text-lg">{lead}</p>
        </motion.div>
      </div>

      <ArchDivider />
    </header>
  );
}

// ── CTA band (vibrant, reused site-wide) ──────────────────────────────────────
export function CtaBand({ over = "bg-ivory" }: { over?: string }) {
  return (
    <section className={cn("relative overflow-hidden", over)}>
      <ArchDivider flip fill="#2a090f" className="bg-transparent" />
      <div className="relative bg-oxblood">
        <div className="kolam-gold absolute inset-0" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-r from-maroon via-crimson/70 to-saffron/40 opacity-90"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 py-20 text-center md:py-28">
          <LotusMark className="h-10 w-10 text-ivory" />
          <Reveal>
            <h2 className="font-display max-w-3xl text-4xl leading-tight font-semibold text-balance text-ivory md:text-6xl">
              Begin your child’s <span className="text-goldrush italic">classical journey</span> today.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xl text-base text-ivory/80 md:text-lg">
              Vijayadasami admissions are open with limited seats. Visit us, meet the gurus and let
              the first free trial class do the talking.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              onClick={() => trackEvent("cta_click", { event_label: "book_free_trial_band" })}
              className="group inline-flex items-center gap-3 rounded-full bg-ivory px-8 py-4 text-sm font-bold tracking-wide text-ink uppercase transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_20px_60px_-15px_rgba(245,163,0,0.6)]"
            >
              Enroll Today
              <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/classes"
              className="inline-flex items-center gap-3 rounded-full border border-ivory/40 px-8 py-4 text-sm font-bold tracking-wide text-ivory uppercase transition-all duration-300 hover:border-ivory hover:bg-ivory/10"
            >
              Explore Classes
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
