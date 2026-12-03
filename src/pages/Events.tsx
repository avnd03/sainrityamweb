import { Link } from "react-router-dom";
import { CalendarDays, Clock, MapPin, ArrowRight, Sparkles, PartyPopper, Trophy, Music } from "lucide-react";
import SEO from "../components/SEO";
import {
  Reveal,
  SectionHeading,
  PageHero,
  CtaBand,
  Marquee,
} from "../components/ui";
import { SEO as SEO_TXT, EVENTS, GALLERY, IMG } from "../data";
import { cn } from "../utils/cn";

const TRADITIONS = [
  {
    icon: Trophy,
    title: "Arangetrams & Salangai Pooja",
    text: "The sacred milestones of a dancer's life — from the first ankle bells to the full solo debut with live orchestra.",
  },
  {
    icon: PartyPopper,
    title: "Annual Day — Nritya Sangamam",
    text: "Every spring, 150+ students fill the stage with a themed margam, group vignettes and a gallery of student art.",
  },
  {
    icon: Music,
    title: "Margazhi Season Recitals",
    text: "When Thanjavur's music season arrives each December–January, our students take their place in its recital halls.",
  },
];

const MONTHS: Record<string, string> = {
  Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
  Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12",
};

export default function Events() {
  const featured = EVENTS.find((e) => e.featured) ?? EVENTS[0];
  const rest = EVENTS.filter((e) => e.id !== featured.id);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: EVENTS.map((ev, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Event",
        name: ev.title,
        description: ev.description,
        location: { "@type": "Place", name: ev.venue },
        startDate: `${ev.year}-${MONTHS[ev.month] ?? "01"}-${ev.day.padStart(2, "0")}`,
      },
    })),
  };

  return (
    <>
      <SEO {...SEO_TXT.events} path="/events" jsonLd={jsonLd} />

      <PageHero
        eyebrow="Events & Celebrations"
        title={
          <>
            Where our students <span className="text-goldrush italic">meet the stage.</span>
          </>
        }
        lead="From the first Salangai Pooja to grand arangetrams, Margazhi recitals, summer camps and festival stages — life at Sai Nrityam moves to a full calendar of performance."
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Events", to: "/events" },
        ]}
        devanagari="॥ रङ्गभूमिः जीवनस्य दर्पणम् ॥"
      />

      {/* ═══ FEATURED EVENT ═══ */}
      <section>
        <div className="mx-auto max-w-7xl px-5 pt-16 md:px-8 md:pt-20">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] shadow-[0_40px_80px_-36px_rgba(69,16,22,0.6)]">
              <img
                src={featured.image}
                alt={featured.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-[30rem] w-full object-cover md:h-[34rem]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-oxblood/95 via-oxblood/55 to-oxblood/10" />
              <div className="absolute inset-0 flex flex-col justify-end p-8 md:justify-center md:p-14 lg:max-w-2xl">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-amberglow px-4 py-1.5 text-[10px] font-bold tracking-[0.22em] text-ink uppercase">
                  <Sparkles className="h-3.5 w-3.5" /> Featured Event
                </span>
                <h2 className="font-display mt-5 text-4xl leading-tight font-semibold text-balance text-ivory md:text-5xl">
                  {featured.title}
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/75 md:text-base">
                  {featured.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-ivory/85">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-amberglow" />
                    {featured.day} {featured.month} {featured.year}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4 text-amberglow" /> {featured.time}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-amberglow" /> {featured.venue}
                  </span>
                </div>
                <Link
                  to="/contact"
                  className="group mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-ivory px-8 py-4 text-xs font-bold tracking-[0.16em] text-ink uppercase transition-transform duration-300 hover:scale-105"
                >
                  Reserve a seat / Enquire
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ ALL UPCOMING ═══ */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <SectionHeading
            eyebrow="Mark Your Calendar"
            title={
              <>
                Upcoming at the <span className="text-rangoli italic">academy.</span>
              </>
            }
            lead="Admissions open days, student recitals, ceremonies and camps — all open to Sai Nrityam families and the art-loving public of Thanjavur."
          />
          <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((ev, i) => (
              <Reveal key={ev.id} delay={(i % 3) * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-maroon/10 shadow-[0_20px_50px_-30px_rgba(69,16,22,0.4)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_32px_70px_-30px_rgba(69,16,22,0.55)]">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={ev.image}
                      alt={ev.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-ivory/95 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.18em] text-maroon uppercase">
                      <ev.categoryIcon className="h-3 w-3" /> {ev.category}
                    </span>
                    <div className="absolute right-4 -bottom-6 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-maroon to-crimson text-center text-ivory shadow-lg">
                      <div>
                        <p className="font-display text-2xl leading-none font-bold text-amberglow">
                          {ev.day}
                        </p>
                        <p className="mt-0.5 text-[9px] font-bold tracking-[0.2em] uppercase">
                          {ev.month}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-6 pt-8">
                    <h3 className="font-display text-xl leading-snug font-semibold text-ink transition-colors group-hover:text-maroon">
                      {ev.title}
                    </h3>
                    <p className="line-clamp-3 text-sm leading-relaxed text-ink/60">
                      {ev.description}
                    </p>
                    <div className="mt-auto flex flex-col gap-1.5 border-t border-maroon/10 pt-4 text-xs font-medium text-ink/60">
                      <span className="inline-flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-crimson" /> {ev.time} · {ev.year}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-crimson" /> {ev.venue}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ RIBBON ═══ */}
      <div className="rotate-[0.6deg] bg-gradient-to-r from-peacock via-maroon to-crimson py-4 text-ivory shadow-lg">
        <Marquee
          items={[
            "Arangetrams",
            "Salangai Pooja",
            "Margazhi Recitals",
            "Summer Camps",
            "Temple Festivals",
            "Competitions",
          ]}
        />
      </div>

      {/* ═══ ANNUAL TRADITIONS ═══ */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <SectionHeading
            eyebrow="Our Annual Traditions"
            title={
              <>
                Rites of passage we <span className="text-rangoli italic">celebrate together.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {TRADITIONS.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.09}>
                <div className="group relative h-full overflow-hidden rounded-3xl bg-white p-8 ring-1 ring-maroon/10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-28px_rgba(69,16,22,0.45)]">
                  <div className="absolute top-0 left-0 h-1.5 w-full bg-gradient-to-r from-amberglow via-crimson to-peacock" />
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-maroon to-crimson text-ivory transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                    <t.icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display mt-6 text-2xl leading-snug font-semibold text-ink">
                    {t.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/60">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ GALLERY ═══ */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <SectionHeading
            eyebrow="From the Wings"
            title={
              <>
                Moments we’re <span className="text-rangoli italic">proud of.</span>
              </>
            }
            lead="Glimpses from our stages, studios and celebrations over the years."
          />
          <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-3">
            {GALLERY.map((g, i) => (
              <Reveal key={g.src} delay={(i % 3) * 0.07}>
                <figure className="group relative overflow-hidden rounded-3xl ring-1 ring-maroon/10">
                  <img
                    src={g.src}
                    alt={g.alt}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "w-full object-cover transition-transform duration-700 group-hover:scale-110",
                      i % 3 === 1 ? "h-72 md:h-96" : "h-72 md:h-80"
                    )}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-oxblood/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <figcaption className="absolute inset-x-0 bottom-0 translate-y-4 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="font-display text-lg font-semibold text-ivory">{g.caption}</p>
                    <p className="text-xs text-ivory/70">Sai Nrityam Academy, Thanjavur</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          {/* Perform with us */}
          <Reveal className="mt-16">
            <div className="relative overflow-hidden rounded-[2.5rem]">
              <img
                src={IMG.stageShow}
                alt="Classical dance students of Sai Nrityam Academy performing under stage lights at a Thanjavur event"
                loading="lazy"
                decoding="async"
                className="h-80 w-full object-cover md:h-96"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-oxblood/90 via-oxblood/55 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center gap-4 p-8 md:p-14 lg:max-w-xl">
                <h3 className="font-display text-3xl leading-tight font-semibold text-ivory md:text-4xl">
                  Want your child on <span className="text-goldrush italic">this stage?</span>
                </h3>
                <p className="text-sm leading-relaxed text-ivory/75 md:text-base">
                  Every performer you see here started with one free trial class. Yours can too.
                </p>
                <Link
                  to="/contact"
                  className="group mt-2 inline-flex w-fit items-center gap-3 rounded-full bg-ivory px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-ink uppercase transition-transform duration-300 hover:scale-105"
                >
                  Start the journey
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
