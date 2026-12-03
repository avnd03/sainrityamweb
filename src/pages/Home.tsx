import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Star,
  Sparkles,
  MapPin,
  Quote,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";
import SEO from "../components/SEO";
import {
  Reveal,
  SectionHeading,
  Marquee,
  Mandala,
  ArchImage,
  ArchDivider,
  LotusMark,
  Counter,
  CtaBand,
  EASE,
} from "../components/ui";
import {
  SEO as SEO_TXT,
  IMG,
  SITE,
  CLASSES,
  STATS,
  MARQUEE_ITEMS,
  VALUES,
  EVENTS,
  TESTIMONIALS,
  SHLOKA,
} from "../data";
import { cn } from "../utils/cn";
import { trackEvent } from "../utils/analytics";
export default function Home() {
  const featured = EVENTS.find((e) => e.featured) ?? EVENTS[0];
  const nextEvents = EVENTS.filter((e) => e.id !== featured.id).slice(0, 3);

  return (
    <>
      <SEO {...SEO_TXT.home} path="/" />

      {/* ════════════ HERO ════════════ */}
      <section className="relative overflow-hidden">
        <div className="kolam-ink absolute inset-0" aria-hidden="true" />
        <div
          className="absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-amberglow/25 blur-[130px]"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/3 -right-40 h-[26rem] w-[26rem] rounded-full bg-crimson/15 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pt-44 pb-20 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-48 lg:pb-28">
          {/* Copy */}
          <div className="relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="font-dev mb-5 text-lg text-maroon/80 italic md:text-xl"
            >
              ॥ नृत्यं सङ्गीतं कला च — सरस्वत्याः प्रसादः ॥
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.08, ease: EASE }}
              className="font-display text-[13vw] leading-[1.02] font-semibold text-balance text-ink sm:text-6xl md:text-7xl lg:text-[4.6rem]"
            >
              Where <span className="text-rangoli italic">tradition</span> takes the{" "}
              <span className="text-goldrush italic">stage.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
              className="mt-7 max-w-xl text-base leading-relaxed text-ink/70 md:text-lg"
            >
              <strong className="font-semibold text-ink">Sai Nrityam Academy</strong> is Thanjavur’s
              premier academy of fine arts — nurturing young artists in{" "}
              <strong className="font-semibold text-ink">Bharatanatyam, Carnatic vocal, Veena,
              Violin and Arts &amp; Crafts</strong>. Rooted in the Tanjore tradition, taught with
              discipline, devotion and delight.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.32, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/contact"
                onClick={() => trackEvent("cta_click", { event_label: "book_free_trial_hero" })}
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-maroon via-crimson to-saffron bg-[length:200%_100%] bg-left px-8 py-4 text-sm font-bold tracking-wide text-ivory uppercase shadow-xl shadow-crimson/30 transition-all duration-500 hover:bg-right hover:shadow-crimson/50"
              >
                Enroll
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
              <Link
                to="/classes"
                className="inline-flex items-center gap-3 rounded-full border-2 border-maroon/25 px-8 py-[14px] text-sm font-bold tracking-wide text-maroon uppercase transition-all duration-300 hover:border-crimson hover:text-crimson"
              >
                Explore Classes
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amberglow text-amberglow" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-ink/80">
                  4.9 on Google · loved by families
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-ink/80">
                <MapPin className="h-4 w-4 text-crimson" />
                Thanjavur
              </div>
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.25, ease: EASE }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <Mandala className="animate-spin-slower absolute -top-14 -left-10 h-56 w-56 text-amberglow md:h-72 md:w-72" />
            <div
              className="arch absolute -right-4 top-10 hidden h-full w-full rounded-t-full ring-1 ring-dashed ring-crimson/40 md:block"
              aria-hidden="true"
            />
            <ArchImage
              src={IMG.heroDancer}
              alt="Bharatanatyam dancer in vibrant red and gold attire — classical dance training at Sai Nrityam Academy, Thanjavur"
              className="relative z-10 h-[30rem] w-full shadow-[0_40px_80px_-30px_rgba(69,16,22,0.55)] md:h-[34rem]"
            />

            {/* Floating admission card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
              className="animate-float absolute -right-3 bottom-16 z-20 md:-right-8"
            >
              <div className="flex items-center gap-3 rounded-2xl bg-ink/90 px-5 py-4 text-ivory shadow-2xl backdrop-blur-md">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-crimson to-saffron">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-bold tracking-[0.22em] text-amberglow uppercase">
                    Vijayadasami 2026
                  </p>
                  <p className="font-display text-base font-semibold">Admissions Open</p>
                </div>
              </div>
            </motion.div>

            {/* Floating art chip */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
              className="animate-float-late absolute -left-4 top-24 z-20 md:-left-10"
            >
              <div className="rounded-2xl bg-ivory/90 px-5 py-3.5 shadow-xl ring-1 ring-maroon/15 backdrop-blur-md">
                <p className="font-display text-sm font-semibold text-maroon">
                  5 art forms · one family
                </p>
                <p className="text-xs text-ink/55">Dance · Music · Instruments · Art</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ════════════ MARQUEE RIBBON ════════════ */}
      <div className="relative -rotate-[0.6deg] bg-gradient-to-r from-maroon via-crimson to-saffron py-4 text-ivory shadow-lg">
        <Marquee items={MARQUEE_ITEMS} />
      </div>

      {/* ════════════ WELCOME / ABOUT TEASER ════════════ */}
      <section className="relative overflow-hidden bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-2">
          {/* Collage */}
          <div className="relative">
            <Reveal>
              <ArchImage
                src={IMG.dancerTree}
                alt="Bharatanatyam practice beneath a blossoming tree at Sai Nrityam Academy in Thanjavur"
                className="h-[26rem] w-[74%] shadow-2xl md:h-[30rem]"
              />
            </Reveal>
            <Reveal
              delay={0.15}
              className="absolute -right-2 bottom-10 w-[52%] md:right-4"
            >
              <div className="overflow-hidden rounded-3xl shadow-2xl ring-4 ring-cream">
                <img
                  src={IMG.footwork}
                  alt="Close-up of classical Bharatanatyam footwork and ghungroo bells during training in Thanjavur"
                  loading="lazy"
                  decoding="async"
                  className="h-56 w-full object-cover md:h-64"
                />
              </div>
            </Reveal>
            <div
              className="absolute -bottom-6 left-6 rounded-2xl bg-maroon px-6 py-4 text-ivory shadow-xl"
              aria-hidden="true"
            >
              <p className="font-display text-3xl font-semibold text-amberglow">10+</p>
              <p className="text-[10px] font-bold tracking-[0.22em] uppercase opacity-75">
                Years in Thanjavur
              </p>
            </div>
          </div>

          {/* Copy */}
          <div className="flex flex-col gap-6">
            <SectionHeading
              align="left"
              eyebrow="Vanakkam — Welcome"
              title={
                <>
                  A <span className="text-rangoli italic">gurukulam</span> for the modern child.
                </>
              }
            />
            <Reveal delay={0.1}>
              <p className="text-base leading-relaxed text-ink/70 md:text-lg">
                In the land of the Brihadeeswarar temple, art is not an extracurricular — it is a
                way of life. At Sai Nrityam Academy, centuries-old traditions of Tamil Nadu are
                passed to the next generation with warmth and rigour, one adavu, one swara and one
                brushstroke at a time.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {[
                  "Authentic Tanjore-style pedagogy",
                  "Small batches, personal correction",
                  "Regular stage & exam milestones",
                  "Safe, joyful, child-first studios",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm font-medium text-ink/80">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-peacock" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.26} className="rounded-2xl border-l-4 border-crimson bg-ivory p-5 shadow-sm">
              <p className="font-dev text-lg text-maroon italic">“{SHLOKA.dev}”</p>
              <p className="mt-1.5 text-sm text-ink/60">
                {SHLOKA.translation} — <span className="font-semibold">{SHLOKA.source}</span>
              </p>
            </Reveal>
            <Reveal delay={0.32}>
              <Link
                to="/about"
                className="group inline-flex w-fit items-center gap-3 text-sm font-bold tracking-[0.16em] text-crimson uppercase"
              >
                Read our story
                <span className="grid h-9 w-9 place-items-center rounded-full border border-crimson/40 transition-all duration-300 group-hover:bg-crimson group-hover:text-ivory">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ════════════ CLASSES ════════════ */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <SectionHeading
            eyebrow="Our Classes"
            title={
              <>
                Five art forms. <span className="text-rangoli italic">One stage</span> for every
                dream.
              </>
            }
            lead="From the first adavu to the arangetram, from sarali varisai to the concert stage — choose the art your heart calls for, and we will shape it with care."
          />

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {CLASSES.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 0.1}>
                <Link
                  to={`/classes/${c.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-maroon/10 shadow-[0_18px_50px_-28px_rgba(69,16,22,0.4)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_-28px_rgba(69,16,22,0.5)]"
                >
                  <div className={cn("h-1.5 w-full bg-gradient-to-r", c.accent.grad)} />
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={c.image}
                      alt={c.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                    <span
                      className={cn(
                        "absolute top-4 left-4 grid h-11 w-11 place-items-center rounded-full text-ivory shadow-lg",
                        c.accent.solid
                      )}
                    >
                      <c.icon className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <h3 className="font-display text-2xl font-semibold text-ink transition-colors group-hover:text-maroon">
                      {c.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink/60">{c.tagline}</p>
                    <div className="mt-auto flex items-center justify-between border-t border-maroon/10 pt-4">
                      <span className="text-xs font-semibold tracking-wide text-ink/50 uppercase">
                        {c.age} · {c.duration}
                      </span>
                      <span
                        className={cn(
                          "grid h-9 w-9 place-items-center rounded-full transition-all duration-300 group-hover:rotate-45",
                          c.accent.soft,
                          c.accent.text
                        )}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}

            {/* Guidance card */}
            <Reveal delay={0.2}>
              <Link
                to="/contact"
                className="group relative flex h-full min-h-[26rem] flex-col justify-between overflow-hidden rounded-3xl bg-deeproot p-8 text-ivory shadow-[0_18px_50px_-28px_rgba(69,16,22,0.6)] transition-all duration-500 hover:-translate-y-2"
              >
                <div className="kolam-light absolute inset-0" aria-hidden="true" />
                <Mandala className="animate-spin-slower absolute -right-16 -bottom-16 h-64 w-64 text-amberglow/30" />
                <div className="relative">
                  <LotusMark className="h-9 w-9 text-amberglow" />
                  <h3 className="font-display mt-6 text-3xl leading-snug font-semibold">
                    Not sure which art <span className="text-goldrush italic">calls you?</span>
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-ivory/70">
                    Book a free counselling session and trial class. Our gurus help every child find
                    the discipline where their talent and temperament meet.
                  </p>
                </div>
                <span className="relative mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-ivory px-6 py-3 text-xs font-bold tracking-[0.16em] text-ink uppercase transition-transform duration-300 group-hover:scale-105">
                  Plan a free visit
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ════════════ STATS BAND ════════════ */}
      <section className="relative overflow-hidden bg-deeproot text-ivory">
        <ArchDivider flip />
        <div className="kolam-light absolute inset-0" aria-hidden="true" />
        <Mandala className="animate-spin-slower absolute -top-24 -left-24 h-80 w-80 text-amberglow/20" />
        <Mandala className="animate-spin-slower absolute -right-24 -bottom-24 h-80 w-80 text-crimson/25" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 text-center md:py-24">
          <Reveal>
            <p className="font-dev text-xl text-amberglow italic md:text-2xl">{SHLOKA.dev}</p>
            <p className="mt-2 text-sm text-ivory/60">
              {SHLOKA.translation} — {SHLOKA.source}
            </p>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <Counter value={s.value} suffix={s.suffix} label={s.label} />
              </Reveal>
            ))}
          </div>
        </div>
        <ArchDivider fill="#fff6e4" />
      </section>

      {/* ════════════ FOUNDER + WHY CHOOSE ════════════ */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Founder */}
          <Reveal className="relative">
            <div className="relative mx-auto max-w-sm">
              <div
                className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-amberglow/40 via-crimson/20 to-peacock/30 blur-xl"
                aria-hidden="true"
              />
              <ArchImage
                src={IMG.dancerPose}
                alt="Smt. Narmatha, founder and Bharatanatyam guru of Sai Nrityam Academy Thanjavur, in classical dance pose"
                className="relative h-[30rem] shadow-2xl"
                imgClassName="object-top"
              />
              <div className="absolute inset-x-6 -bottom-8 rounded-2xl bg-ivory p-5 text-center shadow-xl ring-1 ring-maroon/10">
                <Quote className="mx-auto h-5 w-5 text-crimson" />
                <p className="font-display mt-2 text-lg leading-snug font-medium text-ink italic">
                  “Every child carries a rhythm. Our work is simply to help them hear it.”
                </p>
                <p className="mt-3 text-xs font-bold tracking-[0.2em] text-maroon uppercase">
                  {SITE.founder}
                </p>
                <p className="text-[11px] text-ink/55">{SITE.founderRole}</p>
              </div>
            </div>
          </Reveal>

          {/* Values */}
          <div className="flex flex-col gap-8 pt-10 lg:pt-0">
            <SectionHeading
              align="left"
              eyebrow="Why Families Choose Us"
              title={
                <>
                  Tradition kept <span className="text-rangoli italic">rigorous</span>, teaching
                  kept <span className="text-goldrush italic">kind.</span>
                </>
              }
            />
            <div className="grid gap-5 sm:grid-cols-2">
              {VALUES.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.08}>
                  <div className="group flex h-full flex-col gap-3 rounded-3xl bg-ivory p-6 ring-1 ring-maroon/10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_rgba(69,16,22,0.35)]">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-maroon to-crimson text-ivory transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                      <v.icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-semibold text-ink">{v.title}</h3>
                    <p className="text-sm leading-relaxed text-ink/60">{v.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════ EVENTS TEASER ════════════ */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Life at the Academy"
              title={
                <>
                  The stage is <span className="text-rangoli italic">always alive.</span>
                </>
              }
            />
            <Reveal delay={0.1}>
              <Link
                to="/events"
                className="group inline-flex items-center gap-3 rounded-full border-2 border-maroon/25 px-6 py-3 text-xs font-bold tracking-[0.16em] text-maroon uppercase transition-all duration-300 hover:border-crimson hover:text-crimson"
              >
                All events
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Featured */}
            <Reveal>
              <Link
                to="/events"
                className="group relative block overflow-hidden rounded-3xl shadow-[0_30px_70px_-30px_rgba(69,16,22,0.55)]"
              >
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full min-h-[24rem] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-oxblood via-oxblood/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-7 md:p-9">
                  <div className="max-w-md">
                    <span className="inline-flex items-center gap-2 rounded-full bg-amberglow px-3.5 py-1 text-[10px] font-bold tracking-[0.2em] text-ink uppercase">
                      <Sparkles className="h-3 w-3" /> Featured
                    </span>
                    <h3 className="font-display mt-3 text-3xl leading-tight font-semibold text-ivory md:text-4xl">
                      {featured.title}
                    </h3>
                    <p className="mt-2 flex items-center gap-2 text-sm text-ivory/75">
                      <CalendarDays className="h-4 w-4 text-amberglow" />
                      {featured.day} {featured.month} {featured.year} · {featured.venue.split(",")[0]}
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>

            {/* Next events */}
            <div className="flex flex-col gap-5">
              {nextEvents.map((ev, i) => (
                <Reveal key={ev.id} delay={0.08 + i * 0.08}>
                  <Link
                    to="/events"
                    className="group flex items-center gap-5 rounded-3xl bg-white p-5 ring-1 ring-maroon/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-26px_rgba(69,16,22,0.4)]"
                  >
                    <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-maroon to-crimson text-center text-ivory">
                      <div>
                        <p className="font-display text-3xl leading-none font-bold text-amberglow">
                          {ev.day}
                        </p>
                        <p className="mt-1 text-[10px] font-bold tracking-[0.22em] uppercase">
                          {ev.month} {ev.year}
                        </p>
                      </div>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold tracking-[0.22em] text-crimson uppercase">
                        {ev.category}
                      </p>
                      <h3 className="font-display mt-1 truncate text-lg leading-snug font-semibold text-ink transition-colors group-hover:text-maroon">
                        {ev.title}
                      </h3>
                      <p className="mt-1 truncate text-xs text-ink/55">{ev.venue}</p>
                    </div>
                    <ArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-maroon/40 transition-all duration-300 group-hover:text-crimson" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════ TESTIMONIALS ════════════ */}
      <section className="relative overflow-hidden bg-cream">
        <div className="kolam-ink absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <SectionHeading
            eyebrow="Word of Mouth"
            title={
              <>
                Loved by families <span className="text-rangoli italic">across Thanjavur.</span>
              </>
            }
            lead="Real words from parents and students who made Sai Nrityam their second home."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={(i % 2) * 0.1}>
                <figure className="relative flex h-full flex-col gap-5 rounded-3xl bg-ivory p-8 ring-1 ring-maroon/10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-28px_rgba(69,16,22,0.4)]">
                  <Quote className="h-8 w-8 text-crimson/30" />
                  <blockquote className="text-[15px] leading-relaxed text-ink/75">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-auto flex items-center justify-between border-t border-maroon/10 pt-5">
                    <div>
                      <p className="font-display text-base font-semibold text-ink">{t.name}</p>
                      <p className="text-xs font-medium tracking-wide text-maroon/70">{t.role}</p>
                    </div>
                    <div className="flex">
                      {[...Array(t.stars)].map((_, s) => (
                        <Star key={s} className="h-4 w-4 fill-amberglow text-amberglow" />
                      ))}
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════ CTA ════════════ */}
      <CtaBand over="bg-cream" />
    </>
  );
}
