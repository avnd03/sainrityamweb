import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Clock,
  Users,
  GraduationCap,
  Wifi,
  Phone,
  Sparkles,
  IndianRupee,
} from "lucide-react";
import SEO from "../components/SEO";
import {
  Reveal,
  PageHero,
  SectionHeading,
  ArchDivider,
  Mandala,
  CtaBand,
} from "../components/ui";
import { SITE, CLASSES, classBySlug } from "../data";
import { cn } from "../utils/cn";

export default function ClassDetail() {
  const { slug } = useParams();
  const art = classBySlug(slug);
  if (!art) return <Navigate to="/classes" replace />;

  const others = CLASSES.filter((c) => c.slug !== art.slug);
  const Icon = art.icon;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${art.name} Classes in Thanjavur`,
    description: art.seo.description,
    provider: {
      "@type": "School",
      name: SITE.name,
      sameAs: SITE.url,
    },
    location: {
      "@type": "Place",
      address: `${SITE.address}`,
    },
  };

  return (
    <>
      <SEO {...art.seo} path={`/classes/${art.slug}`} image={art.image} jsonLd={jsonLd} />

      <PageHero
        eyebrow={art.keywordsLine}
        title={
          <>
            <span className="text-goldrush italic">{art.name}</span> Classes in Thanjavur
          </>
        }
        lead={art.excerpt}
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Classes", to: "/classes" },
          { label: art.name, to: `/classes/${art.slug}` },
        ]}
        devanagari={art.devanagari}
      />

      {/* ═══ OVERVIEW + STICKY INFO ═══ */}
      <section>
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.25fr_0.75fr]">
          {/* Story */}
          <div className="flex flex-col gap-8">
            <Reveal>
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] uppercase",
                  art.accent.soft,
                  art.accent.text
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {art.tagline}
              </span>
            </Reveal>
            {art.story.map((para, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <p className="text-base leading-relaxed text-ink/70 md:text-lg">{para}</p>
              </Reveal>
            ))}

            <Reveal delay={0.1}>
              <div className="overflow-hidden rounded-3xl ring-1 ring-maroon/15 shadow-[0_28px_60px_-30px_rgba(69,16,22,0.45)]">
                <img
                  src={art.imageWide}
                  alt={art.imageWideAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-72 w-full object-cover md:h-96"
                />
              </div>
            </Reveal>

            {/* Learnings */}
            <div>
              <SectionHeading
                align="left"
                eyebrow="The Curriculum"
                title={
                  <>
                    What you will <span className="text-rangoli italic">learn.</span>
                  </>
                }
                className="!gap-3"
              />
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {art.learnings.map((l, i) => (
                  <Reveal key={l} delay={i * 0.05}>
                    <li className="flex h-full items-start gap-3 rounded-2xl bg-cream p-5 ring-1 ring-maroon/10">
                      <span
                        className={cn(
                          "grid h-8 w-8 shrink-0 place-items-center rounded-full text-ivory",
                          art.accent.solid
                        )}
                      >
                        <BadgeCheck className="h-4 w-4" />
                      </span>
                      <span className="text-sm leading-snug font-medium text-ink/80">{l}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>

            {/* Levels */}
            <div className="mt-4">
              <SectionHeading
                align="left"
                eyebrow="Level by Level"
                title={
                  <>
                    The path from first step to{" "}
                    <span className="text-goldrush italic">first stage.</span>
                  </>
                }
                className="!gap-3"
              />
              <ol className="mt-8 flex flex-col gap-0">
                {art.levels.map((lv, i) => (
                  <Reveal key={lv.name} delay={i * 0.06}>
                    <li className="group relative flex gap-6 pb-8 last:pb-0">
                      {i < art.levels.length - 1 && (
                        <span
                          className="absolute top-12 left-6 h-[calc(100%-3rem)] w-px bg-maroon/20"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={cn(
                          "font-display grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br text-lg font-bold text-ivory",
                          art.accent.grad
                        )}
                      >
                        {i + 1}
                      </span>
                      <div className="pt-1.5">
                        <h3 className="font-display text-xl font-semibold text-ink">{lv.name}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-ink/60">{lv.detail}</p>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>

          {/* Sticky info card */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <div className="overflow-hidden rounded-3xl bg-ivory ring-1 ring-maroon/15 shadow-[0_30px_70px_-32px_rgba(69,16,22,0.5)]">
                <div className={cn("relative h-48", art.accent.solid)}>
                  <img
                    src={art.image}
                    alt={art.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                  <div className="absolute bottom-4 left-5 flex items-center gap-3 text-ivory">
                    <Icon className="h-5 w-5" />
                    <p className="font-display text-2xl font-semibold">{art.name}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-4 p-6">
                  {[
                    { icon: Users, label: "Who can join", value: `${art.age}, kids & adults` },
                    { icon: Clock, label: "Class duration", value: `${art.duration}` },
                    { icon: GraduationCap, label: "Levels", value: art.level },
                    { icon: Wifi, label: "Modes", value: art.mode },
                    { icon: IndianRupee, label: "Fees", value: "Affordable · ask for fee card" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-4 border-b border-maroon/10 pb-3.5 last:border-0 last:pb-0"
                    >
                      <span className="flex items-center gap-2.5 text-xs font-semibold tracking-wide text-ink/55 uppercase">
                        <row.icon className="h-4 w-4 text-maroon" />
                        {row.label}
                      </span>
                      <span className="text-right text-sm font-semibold text-ink">{row.value}</span>
                    </div>
                  ))}
                  <Link
                    to="/contact"
                    className={cn(
                      "group mt-3 inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r px-6 py-4 text-xs font-bold tracking-[0.16em] text-ivory uppercase shadow-lg transition-transform duration-300 hover:scale-[1.03]",
                      art.accent.grad
                    )}
                  >
                    <Sparkles className="h-4 w-4" />
                    Enroll Today
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-maroon/20 px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-maroon uppercase transition-colors hover:border-crimson hover:text-crimson"
                  >
                    <Phone className="h-4 w-4" /> {SITE.phone}
                  </a>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* ═══ OTHER CLASSES ═══ */}
      <section className="relative overflow-hidden bg-deeproot text-ivory">
        <ArchDivider flip />
        <div className="kolam-light absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              dark
              align="left"
              eyebrow="Keep Exploring"
              title={
                <>
                  More arts at <span className="text-goldrush italic">Sai Nrityam.</span>
                </>
              }
            />
            <Link
              to="/classes"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-amberglow uppercase transition-colors hover:text-ivory"
            >
              View all classes <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.07}>
                <Link
                  to={`/classes/${c.slug}`}
                  className="group relative block overflow-hidden rounded-3xl ring-1 ring-ivory/15"
                >
                  <img
                    src={c.image}
                    alt={c.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-oxblood/95 via-oxblood/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <c.icon className={cn("h-5 w-5", c.accent.text, "brightness-150")} />
                    <h3 className="font-display mt-2 text-xl font-semibold text-ivory">
                      {c.name} Classes
                    </h3>
                    <p className="mt-1 text-xs text-ivory/60">{c.age} · {c.mode}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
        <ArchDivider />
      </section>

      {/* ═══ FAQ-ish reassurance + CTA ═══ */}
      <section>
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-5 py-16 text-center md:py-20">
          <Mandala className="animate-spin-slower h-16 w-16 text-amberglow" />
          <Reveal>
            <h2 className="font-display text-3xl leading-tight font-semibold text-balance text-ink md:text-5xl">
              The first {art.name === "Arts & Crafts" ? "brushstroke" : "class"} is{" "}
              <span className="text-rangoli italic">on us.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xl text-base text-ink/65 md:text-lg">
              Come for a free trial {art.name.toLowerCase()} class at our Thanjavur studio. No
              instruments, costume or experience needed to begin — just curiosity.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-maroon via-crimson to-saffron bg-[length:200%_100%] bg-left px-8 py-4 text-sm font-bold tracking-wide text-ivory uppercase shadow-xl shadow-crimson/30 transition-all duration-500 hover:bg-right"
            >
              Reserve my free class
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
