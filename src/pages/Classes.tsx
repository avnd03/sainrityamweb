import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BadgeCheck, Clock, Users, GraduationCap, Wifi } from "lucide-react";
import SEO from "../components/SEO";
import { Reveal, SectionHeading, PageHero, ArchImage, CtaBand, Mandala, LotusMark } from "../components/ui";
import { SEO as SEO_TXT, CLASSES } from "../data";
import { cn } from "../utils/cn";

export default function Classes() {
  return (
    <>
      <SEO {...SEO_TXT.classes} path="/classes" />

      <PageHero
        eyebrow="Our Classes"
        title={
          <>
            Choose your art. <span className="text-goldrush italic">We’ll shape it with care.</span>
          </>
        }
        lead="Five disciplines taught under one roof in Thanjavur — Bharatanatyam, Carnatic vocal, veena, violin and arts & crafts — with level-wise curricula, small batches and stages that grow with the student."
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Classes", to: "/classes" },
        ]}
        devanagari="॥ कला बिना जीवनं शून्यम् ॥"
      />

      {/* ═══ CLASS ROWS ═══ */}
      <section className="relative overflow-hidden">
        <div className="mx-auto flex max-w-7xl flex-col gap-20 px-5 py-20 md:gap-28 md:px-8 md:py-28">
          {CLASSES.map((c, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={c.slug}
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                {/* Image */}
                <Reveal className={cn("relative", flip && "lg:order-2")}>
                  <div
                    className={cn(
                      "absolute -inset-6 rounded-[3rem] opacity-60 blur-2xl",
                      c.accent.soft
                    )}
                    aria-hidden="true"
                  />
                  <ArchImage
                    src={c.image}
                    alt={c.imageAlt}
                    className="relative h-[24rem] w-full shadow-[0_36px_70px_-32px_rgba(69,16,22,0.5)] md:h-[28rem]"
                  />
                  <div
                    className={cn(
                      "absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full px-6 py-3 text-ivory shadow-xl",
                      c.accent.solid
                    )}
                  >
                    <c.icon className="h-5 w-5" />
                    <span className="font-dev text-lg">{c.devanagari}</span>
                  </div>
                </Reveal>

                {/* Copy */}
                <div className={cn("flex flex-col gap-5", flip && "lg:order-1")}>
                  <Reveal delay={0.05}>
                    <p
                      className={cn(
                        "text-xs font-bold tracking-[0.22em] uppercase",
                        c.accent.text
                      )}
                    >
                      {c.keywordsLine}
                    </p>
                    <h2 className="font-display mt-2 text-4xl leading-tight font-semibold text-ink md:text-5xl">
                      {i + 1}. {c.name}
                    </h2>
                  </Reveal>
                  <Reveal delay={0.12}>
                    <p className="text-base leading-relaxed text-ink/70 md:text-lg">{c.excerpt}</p>
                  </Reveal>
                  <Reveal delay={0.18}>
                    <ul className="grid gap-2.5 sm:grid-cols-2">
                      {c.learnings.slice(0, 4).map((l) => (
                        <li key={l} className="flex items-start gap-2.5 text-sm font-medium text-ink/75">
                          <BadgeCheck className={cn("mt-0.5 h-4 w-4 shrink-0", c.accent.text)} />
                          {l}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                  <Reveal delay={0.24} className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold tracking-wide text-ink/55 uppercase">
                    <span className="inline-flex items-center gap-2">
                      <Users className="h-4 w-4 text-maroon" /> {c.age}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Clock className="h-4 w-4 text-maroon" /> {c.duration} / class
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-maroon" /> {c.level}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Wifi className="h-4 w-4 text-maroon" /> {c.mode}
                    </span>
                  </Reveal>
                  <Reveal delay={0.3}>
                    <Link
                      to={`/classes/${c.slug}`}
                      className={cn(
                        "group inline-flex w-fit items-center gap-3 rounded-full bg-gradient-to-r px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-ivory uppercase shadow-lg transition-all duration-300 hover:scale-[1.04]",
                        c.accent.grad
                      )}
                    >
                      {c.name} class details
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ═══ GUIDANCE BAND ═══ */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <Reveal>
            <div className="relative flex flex-col items-center gap-8 overflow-hidden rounded-[2.5rem] bg-deeproot px-8 py-14 text-center text-ivory md:py-16">
              <div className="kolam-light absolute inset-0" aria-hidden="true" />
              <Mandala className="animate-spin-slower absolute -top-20 -left-20 h-72 w-72 text-amberglow/25" />
              <Mandala className="animate-spin-slower absolute -right-20 -bottom-20 h-72 w-72 text-crimson/25" />
              <LotusMark className="relative h-9 w-9 text-amberglow" />
              <h2 className="font-display relative max-w-2xl text-3xl leading-tight font-semibold text-balance md:text-5xl">
                Can’t decide between <span className="text-goldrush italic">dance, music or art?</span>
              </h2>
              <p className="relative max-w-xl text-sm leading-relaxed text-ivory/70 md:text-base">
                Many Sai Nrityam students learn two disciplines — a dance and an instrument, a song
                and a brush. Book a free counselling session; we’ll help you design the right
                combination and schedule.
              </p>
              <Link
                to="/contact"
                className="group relative inline-flex items-center gap-3 rounded-full bg-ivory px-8 py-4 text-sm font-bold tracking-wide text-ink uppercase transition-transform duration-300 hover:scale-105"
              >
                Ask for guidance
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ SCHEDULE NOTE ═══ */}
      <section>
        <div className="mx-auto max-w-4xl px-5 py-16 text-center md:py-20">
          <SectionHeading
            eyebrow="Batches & Timings"
            title={
              <>
                Weekday evenings. <span className="text-rangoli italic">Weekend mornings.</span>
              </>
            }
            lead="Batches run Monday to Saturday across morning and evening slots for school children and adults, with online options for out-of-town students. Class sizes are capped to protect personal attention — contact us for the current timetable and seat availability."
          />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
