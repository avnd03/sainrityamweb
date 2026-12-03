import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Landmark, Quote, Target, Telescope } from "lucide-react";
import SEO from "../components/SEO";
import {
  Reveal,
  SectionHeading,
  PageHero,
  ArchImage,
  ArchDivider,
  Mandala,
  LotusDivider,
  Counter,
  CtaBand,
} from "../components/ui";
import { SEO as SEO_TXT, IMG, SITE, STATS, TIMELINE, VALUES } from "../data";
import { cn } from "../utils/cn";

export default function About() {
  return (
    <>
      <SEO {...SEO_TXT.about} path="/about" />

      <PageHero
        eyebrow="Our Story"
        title={
          <>
            Art is our <span className="text-goldrush italic">inheritance.</span>
          </>
        }
        lead="In Thanjavur — the rice bowl of Tamil Nadu and the beating heart of its classical arts — Sai Nrityam Academy keeps a sacred promise: that every generation inherits the dance, the music and the colours of this land."
        crumbs={[
          { label: "Home", to: "/" },
          { label: "About", to: "/about" },
        ]}
        devanagari="॥ विद्या ददाति विनयम् ॥"
      />

      {/* ═══ STORY ═══ */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col gap-6">
            <SectionHeading
              align="left"
              eyebrow="Since 2020"
              title={
                <>
                  <span className="text-rangoli italic">About Us</span>
                </>
              }
            />
            <Reveal delay={0.1}>
              <div className="space-y-5 text-base leading-relaxed text-ink/70 md:text-lg">
                <p>
                  Sai Nrityam Academy of Fine Arts is a dedicated institution for the learning, practice, and preservation of India’s rich classical arts. Located in Thanjavur, the cultural heart of Tamil Nadu, our academy provides students with a nurturing environment to discover the beauty of Bharatanatyam, Carnatic Vocal, and Veena.
                </p>
                <p>
                  At Sai Nrityam Academy, we believe that classical arts are not merely skills to be learned, but traditions to be experienced, respected, and carried forward to future generations. Our teaching focuses on developing strong foundations in technique, rhythm, expression, discipline, and artistic understanding, while encouraging every student to grow with confidence and passion.
                </p>

                <h3 class="font-display mt-5 mb-2 text-lg font-semibold">Our Approach</h3>
                <p>
                  We follow a structured and progressive approach to learning, supporting students from their first steps through advanced stages of training. Our classes are designed to accommodate learners of different ages and experience levels, with individual attention and guidance throughout their artistic journey.
                </p>
                <p>
                  Beyond regular classes, the academy also provides opportunities for online learning, workshops, performances, Salangai Pooja, Arangetram preparation, and custom choreography for individuals and groups.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="relative">
            <Reveal>
              <ArchImage
                src={IMG.templeDetail}
                alt="The ancient Brihadeeswarar temple architecture of Thanjavur that inspires the teaching philosophy of Sai Nrityam Academy"
                className="h-[28rem] w-full shadow-2xl md:h-[32rem]"
              />
            </Reveal>
            <Reveal
              delay={0.15}
              className="absolute -bottom-8 -left-4 max-w-xs rounded-2xl bg-ivory p-5 shadow-xl ring-1 ring-maroon/10 md:-left-10"
            >
              <Landmark className="h-6 w-6 text-crimson" />
              <p className="font-display mt-2 text-lg leading-snug font-semibold text-ink">
                Rooted in the city of the Great Living Chola Temples
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══ MISSION & VISION ═══ */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          {[
            {
              icon: Target,
              title: "Our Mission",
              grad: "from-maroon to-crimson",
              text: "To preserve and propagate the classical arts of Tamil Nadu by giving every student — child or adult, beginner or advanced — authentic, structured and joyful training in Bharatanatyam, Carnatic music, veena, violin and the visual arts.",
            },
            {
              icon: Telescope,
              title: "Our Vision",
              grad: "from-saffron to-amberglow",
              text: "To nurture passionate and disciplined artists while keeping the timeless traditions of Indian classical dance and music alive. We aspire to create an environment where students learn not only the art, but also the values of dedication, discipline, cultural awareness, and respect for tradition.",
            },
          ].map((m, i) => (
            <Reveal key={m.title} delay={i * 0.12}>
              <div className="group relative h-full overflow-hidden rounded-3xl bg-white p-9 ring-1 ring-maroon/10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-28px_rgba(69,16,22,0.45)]">
                <div
                  className={cn(
                    "absolute top-0 left-0 h-1.5 w-full bg-gradient-to-r",
                    m.grad
                  )}
                />
                <span
                  className={cn(
                    "grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br text-ivory transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110",
                    m.grad
                  )}
                >
                  <m.icon className="h-6 w-6" />
                </span>
                <h3 className="font-display mt-6 text-3xl font-semibold text-ink">{m.title}</h3>
                <p className="mt-4 leading-relaxed text-ink/65">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ═══ FOUNDER SPOTLIGHT ═══ */}
      <section className="relative overflow-hidden">
        <div className="kolam-ink absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-sm">
              <Mandala className="animate-spin-slower absolute -top-12 -right-12 h-44 w-44 text-saffron/70" />
              <ArchImage
                src={IMG.founder}
                alt={`${SITE.founder}, founder and artistic director of Sai Nrityam Academy Thanjavur, performing Bharatanatyam`}
                className="relative h-[30rem] shadow-2xl"
                imgClassName="object-top"
              />
              <div className="absolute -bottom-6 left-1/2 w-max -translate-x-1/2 rounded-full bg-gradient-to-r from-maroon to-crimson px-7 py-3 text-center shadow-lg">
                <p className="font-display text-base font-semibold text-ivory">{SITE.founder}</p>
                <p className="text-[10px] font-bold tracking-[0.24em] text-amberglow uppercase">
                  {SITE.founderRole}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="order-1 flex flex-col gap-6 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Meet Your Guru"
              title={
                <>
                  Taught with the patience of a mother and the eye of a{" "}
                  <span className="text-rangoli italic">nattuvanar.</span>
                </>
              }
            />
            <Reveal delay={0.1}>
              <div className="space-y-5 text-base leading-relaxed text-ink/70 md:text-lg">
                <p>
                  Trained in the Tanjore tradition of Bharatanatyam and seasoned on stages across
                  Tamil Nadu, {SITE.founder} has spent over a decade and a half folding the classical
                  arts into everyday family life. Parents know her for her kindness; students know
                  her for the corrections that never bruise and the standards that never drop.
                </p>
                <p>
                  Under her artistic direction, Sai Nrityam’s faculty of vocal, veena, violin and
                  art gurus follow one shared philosophy: <em>rigour with warmth</em> — technique
                  taught thoroughly, and talent treated gently.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <ul className="grid max-w-xl gap-3 sm:grid-cols-2">
                {[
                  "15+ years of stage & teaching experience",
                  "Tanjore-style Bharatanatyam & nattuvangam",
                  "Guided 500+ students, beginner to arangetram",
                  "Guest faculty for abhinaya intensives",
                ].map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-sm font-medium text-ink/80">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-peacock" />
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.24} className="flex items-start gap-4 rounded-2xl bg-cream p-5 ring-1 ring-maroon/10">
              <Quote className="h-6 w-6 shrink-0 text-crimson" />
              <p className="font-display text-lg leading-snug text-ink italic">
                “A dancer is not made in the classroom. She is made in the daily practice that the
                classroom teaches her to love.”
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ArchDivider flip />


      {/* ═══ VALUES STRIP ═══ */}
      <section>
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <SectionHeading
            eyebrow="What We Stand For"
            title={
              <>
                Four promises, <span className="text-rangoli italic">kept daily.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="group flex h-full flex-col items-center gap-4 rounded-3xl bg-cream p-8 text-center ring-1 ring-maroon/10 transition-all duration-500 hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_24px_50px_-24px_rgba(69,16,22,0.4)]">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-maroon to-crimson text-ivory transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-ink">{v.title}</h3>
                  <p className="text-sm leading-relaxed text-ink/60">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ HERITAGE BAND ═══ */}
      <section className="relative">
        <div className="relative h-[30rem] overflow-hidden md:h-[34rem]">
          <img
            src={IMG.templeSunrise}
            alt="Sunrise over the UNESCO-listed Brihadeeswarar temple in Thanjavur, the heritage city of Sai Nrityam Academy"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-oxblood/95 via-oxblood/50 to-oxblood/30" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
            <Reveal>
              <p className="font-dev text-lg text-amberglow italic md:text-xl">
                ॥ त्रयीं नृत्तं गान्धर्वं च ॥
              </p>
              <h2 className="font-display mt-4 max-w-3xl text-4xl leading-tight font-semibold text-balance text-ivory md:text-6xl">
                Thanjavur is not just our city.{" "}
                <span className="text-goldrush italic">It is our syllabus.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-ivory/75 md:text-base">
                The town of the Brihadeeswarar temple, the Thanjavur Quartet, the Thanjavur veena
                and Thanjavur painting — our students grow up inside a living museum, and we make
                sure they know it.
              </p>
            </Reveal>
          </div>
        </div>
        <div className="relative bg-oxblood">
          <div className="kolam-gold absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-14 md:grid-cols-4">
            {STATS.map((s) => (
              <Counter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ NEXT STEP ═══ */}
      <section className="bg-ivory">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-5 py-20 text-center md:py-24">
          <LotusDivider />
          <Reveal>
            <h2 className="font-display text-4xl leading-tight font-semibold text-balance text-ink md:text-5xl">
              Come, meet the arts in <span className="text-rangoli italic">person.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xl text-base text-ink/65 md:text-lg">
              The best way to know Sai Nrityam is to spend an hour with us — watch a class, meet a
              guru, feel the rhythm of the studios.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/classes"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-maroon via-crimson to-saffron bg-[length:200%_100%] bg-left px-8 py-4 text-sm font-bold tracking-wide text-ivory uppercase shadow-xl shadow-crimson/30 transition-all duration-500 hover:bg-right"
            >
              See our classes
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-full border-2 border-maroon/25 px-8 py-[14px] text-sm font-bold tracking-wide text-maroon uppercase transition-colors hover:border-crimson hover:text-crimson"
            >
              Plan a visit
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
