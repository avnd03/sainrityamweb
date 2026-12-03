import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Sparkles,
  Loader2,
  Inbox,
} from "lucide-react";
import SEO from "../components/SEO";
import { Reveal, SectionHeading, PageHero, CtaBand, EASE } from "../components/ui";
import { trackEvent } from "../utils/analytics";
import { SEO as SEO_TXT, SITE, CLASSES, FAQS, SHLOKA } from "../data";
import { cn } from "../utils/cn";

const INFO = [
  {
    icon: MapPin,
    title: "Visit the Academy",
    lines: [SITE.address],
    action: { label: "Get directions", href: "https://maps.google.com/?q=Sai+Nrityam+Academy+Thanjavur" },
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: [SITE.phone, "Between 9 AM – 7:30 PM, Mon–Sat"],
    action: { label: "Call now", href: SITE.phoneHref },
  },
  {
    icon: Mail,
    title: "Write to Us",
    lines: [SITE.email, "We reply within a working day"],
    action: { label: "Send email", href: `mailto:${SITE.email}` },
  },
  {
    icon: Clock,
    title: "Studio Hours",
    lines: [SITE.hours, SITE.hoursNote],
    action: null,
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", interest: "", message: "" });
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [usedMailApp, setUsedMailApp] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const reset = () => {
    setStatus("idle");
    setUsedMailApp(false);
  };

  const enquiryLines = () => [
    `Vanakkam Sai Nrityam Academy! I would like to enquire about admissions.`,
    ``,
    `Name: ${form.name}`,
    `Phone / WhatsApp: ${form.phone}`,
    `Email: ${form.email || "Not provided"}`,
    `Class interested in: ${form.interest}`,
    `Message: ${form.message || "—"}`,
    ``,
    `— Sent from the website contact form`,
  ];

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      // Primary path: no-backend email delivery (FormSubmit) → academy's inbox.
      const res = await fetch(SITE.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New admission enquiry — ${form.interest || "General"} (sainrityam.in)`,
          _template: "table",
          _captcha: "false",
          ...(form.email ? { _replyto: form.email } : {}),
          _honey: honey,
          "Student / Parent Name": form.name,
          "Phone / WhatsApp": form.phone,
          Email: form.email || "Not provided",
          "Class interested in": form.interest,
          Message: form.message || "—",
          Source: "Website contact form",
        }),
      });
      if (!res.ok) throw new Error(`Form endpoint responded with ${res.status}`);
      trackEvent("generate_lead", {
        event_category: "leads",
        event_label: form.interest,
        method: "email",
      });
      setUsedMailApp(false);
      setStatus("sent");
    } catch {
      // Fallback: open the visitor's own mail app with the enquiry pre-filled.
      const subject = encodeURIComponent(
        `Admission enquiry — ${form.interest || "Fine Arts"} | Sai Nrityam Academy`
      );
      const body = encodeURIComponent(enquiryLines().join("\n"));
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
      trackEvent("generate_lead", {
        event_category: "leads",
        event_label: form.interest,
        method: "mail_app",
      });
      setUsedMailApp(true);
      setStatus("sent");
    }
  };

  return (
    <>
      <SEO {...SEO_TXT.contact} path="/contact" />

      <PageHero
        eyebrow="Contact & Admissions"
        title={
          <>
            Let’s begin with a <span className="text-goldrush italic">vanakkam.</span>
          </>
        }
        lead="Book a free trial class, ask about fees and batch timings, or simply come watch an hour of practice — the doors of our Thanjavur studios are always open to art lovers."
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Contact", to: "/contact" },
        ]}
        devanagari="॥ आगच्छतु — स्वागतम् ॥"
      />

      {/* ═══ INFO CARDS ═══ */}
      <section>
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-16 sm:grid-cols-2 md:px-8 md:py-20 lg:grid-cols-4">
          {INFO.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.07}>
              <div className="group flex h-full flex-col gap-4 rounded-3xl bg-white p-7 ring-1 ring-maroon/10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_55px_-26px_rgba(69,16,22,0.45)]">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-maroon to-crimson text-ivory transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <card.icon className="h-5 w-5" />
                </span>
                <h2 className="font-display text-xl font-semibold text-ink">{card.title}</h2>
                <div className="text-sm leading-relaxed text-ink/60">
                  {card.lines.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
                {card.action && (
                  <a
                    href={card.action.href}
                    target={card.action.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 pt-2 text-xs font-bold tracking-[0.18em] text-crimson uppercase transition-colors hover:text-maroon"
                  >
                    {card.action.label} <Send className="h-3 w-3" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ═══ FORM + SIDE ═══ */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Form */}
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-white p-8 ring-1 ring-maroon/10 shadow-[0_32px_70px_-34px_rgba(69,16,22,0.5)] md:p-12">
              <div className="absolute top-0 left-0 h-1.5 w-full bg-gradient-to-r from-maroon via-crimson to-saffron" />
              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="flex min-h-[28rem] flex-col items-center justify-center gap-5 text-center"
                  >
                    <span className="grid h-20 w-20 place-items-center rounded-full bg-peacock/10 text-peacock">
                      <CheckCircle2 className="h-10 w-10" />
                    </span>
                    <h2 className="font-display text-3xl font-semibold text-ink">
                      Nandri — thank you!
                    </h2>
                    <p className="max-w-md text-sm leading-relaxed text-ink/60 md:text-base">
                      {usedMailApp ? (
                        <>
                          Your mail app has opened with the enquiry pre-filled — just hit send and
                          it will reach our inbox at{" "}
                          <span className="font-semibold text-ink">{SITE.email}</span>.
                        </>
                      ) : (
                        <>
                          Your enquiry is on its way to our inbox at{" "}
                          <span className="font-semibold text-ink">{SITE.email}</span>. Our team
                          will get back to you shortly to confirm your free trial class.
                        </>
                      )}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={SITE.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent("contact_click", { method: "whatsapp" })}
                        className="inline-flex items-center gap-2.5 rounded-full bg-peacock px-6 py-3 text-xs font-bold tracking-[0.16em] text-ivory uppercase transition-transform duration-300 hover:scale-105"
                      >
                        <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                      </a>
                      <button
                        onClick={reset}
                        className="rounded-full border-2 border-maroon/25 px-6 py-3 text-xs font-bold tracking-[0.16em] text-maroon uppercase transition-colors hover:border-crimson hover:text-crimson"
                      >
                        Send another enquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={submit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col gap-5"
                    aria-label="Admission enquiry form"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-crimson to-saffron text-ivory">
                        <Sparkles className="h-5 w-5" />
                      </span>
                      <div>
                        <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                          Book your free trial class
                        </h2>
                        <p className="text-xs text-ink/55">
                          Fill this in — it lands straight in the academy’s inbox.
                        </p>
                      </div>
                    </div>

                    {/* Honeypot — invisible to humans, filters spam bots */}
                    <input
                      type="text"
                      name="_honey"
                      value={honey}
                      onChange={(e) => setHoney(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
                    />

                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="flex flex-col gap-2">
                        <span className="text-xs font-bold tracking-[0.16em] text-maroon uppercase">
                          Student / Parent Name *
                        </span>
                        <input
                          required
                          value={form.name}
                          onChange={set("name")}
                          placeholder="e.g., Ananya Ramesh"
                          className="rounded-xl border border-maroon/20 bg-ivory px-4 py-3.5 text-sm text-ink placeholder:text-ink/35 focus:border-crimson focus:ring-2 focus:ring-crimson/25 focus:outline-none"
                        />
                      </label>
                      <label className="flex flex-col gap-2">
                        <span className="text-xs font-bold tracking-[0.16em] text-maroon uppercase">
                          Phone / WhatsApp *
                        </span>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={set("phone")}
                          placeholder="+91 9XXXX XXXXX"
                          className="rounded-xl border border-maroon/20 bg-ivory px-4 py-3.5 text-sm text-ink placeholder:text-ink/35 focus:border-crimson focus:ring-2 focus:ring-crimson/25 focus:outline-none"
                        />
                      </label>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="flex flex-col gap-2">
                        <span className="text-xs font-bold tracking-[0.16em] text-maroon uppercase">
                          Email
                        </span>
                        <input
                          type="email"
                          value={form.email}
                          onChange={set("email")}
                          placeholder="you@example.com"
                          className="rounded-xl border border-maroon/20 bg-ivory px-4 py-3.5 text-sm text-ink placeholder:text-ink/35 focus:border-crimson focus:ring-2 focus:ring-crimson/25 focus:outline-none"
                        />
                      </label>
                      <label className="flex flex-col gap-2">
                        <span className="text-xs font-bold tracking-[0.16em] text-maroon uppercase">
                          Interested Class *
                        </span>
                        <select
                          required
                          value={form.interest}
                          onChange={set("interest")}
                          className="rounded-xl border border-maroon/20 bg-ivory px-4 py-3.5 text-sm text-ink focus:border-crimson focus:ring-2 focus:ring-crimson/25 focus:outline-none"
                        >
                          <option value="" disabled>
                            Choose an art form
                          </option>
                          {CLASSES.map((c) => (
                            <option key={c.slug} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                          <option value="Not sure — need guidance">Not sure — guide us</option>
                        </select>
                      </label>
                    </div>

                    <label className="flex flex-col gap-2">
                      <span className="text-xs font-bold tracking-[0.16em] text-maroon uppercase">
                        Message
                      </span>
                      <textarea
                        rows={4}
                        value={form.message}
                        onChange={set("message")}
                        placeholder="Tell us the student's age, any prior training, and preferred batch timings…"
                        className="resize-none rounded-xl border border-maroon/20 bg-ivory px-4 py-3.5 text-sm text-ink placeholder:text-ink/35 focus:border-crimson focus:ring-2 focus:ring-crimson/25 focus:outline-none"
                      />
                    </label>

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="group mt-2 inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-maroon via-crimson to-saffron bg-[length:200%_100%] bg-left px-8 py-4 text-sm font-bold tracking-[0.16em] text-ivory uppercase shadow-xl shadow-crimson/30 transition-all duration-500 hover:bg-right hover:shadow-crimson/50 disabled:cursor-not-allowed disabled:opacity-75"
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending to our inbox…
                        </>
                      ) : (
                        <>
                          Send enquiry by email
                          <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </button>
                    <p className="flex items-center justify-center gap-2 text-[11px] font-medium tracking-wide text-ink/45">
                      <Inbox className="h-3.5 w-3.5" />
                      Delivered to {SITE.email} · we usually reply within a working day
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Side: WhatsApp + Map + shloka */}
          <div className="flex flex-col gap-6">
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-3xl bg-deeproot p-8 text-ivory">
                <div className="kolam-light absolute inset-0" aria-hidden="true" />
                <div className="relative">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-peacock text-ivory">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <h3 className="font-display mt-5 text-2xl font-semibold">
                    Fastest reply? <span className="text-goldrush italic">WhatsApp us.</span>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/70">
                    Timings, fees, trial slots, directions — usually answered within the hour during
                    studio time.
                  </p>
                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-ivory px-6 py-3 text-xs font-bold tracking-[0.16em] text-ink uppercase transition-transform duration-300 hover:scale-105"
                  >
                    <MessageCircle className="h-4 w-4" /> {SITE.phone}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="overflow-hidden rounded-3xl ring-1 ring-maroon/15 shadow-lg">
                <iframe
                  title="Sai Nrityam Academy location map — Gandhiji Road, Thanjavur"
                  src="https://www.google.com/maps?q=Sai+Nrityam+Academy+Gandhiji+Road+Thanjavur+Tamil+Nadu&output=embed"
                  className="h-64 w-full border-0 md:h-72"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="rounded-3xl border-l-4 border-crimson bg-white p-6 shadow-sm">
                <p className="font-dev text-lg text-maroon italic">“{SHLOKA.dev}”</p>
                <p className="mt-1.5 text-sm text-ink/60">{SHLOKA.translation}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section>
        <div className="mx-auto max-w-4xl px-5 py-16 md:px-8 md:py-24">
          <SectionHeading
            eyebrow="Good to Know"
            title={
              <>
                Questions parents <span className="text-rangoli italic">ask us.</span>
              </>
            }
          />
          <div className="mt-12 flex flex-col gap-4">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <Reveal key={f.q} delay={i * 0.04}>
                  <div
                    className={cn(
                      "overflow-hidden rounded-3xl ring-1 transition-colors duration-300",
                      open ? "bg-white ring-crimson/30 shadow-[0_20px_45px_-24px_rgba(201,24,74,0.35)]" : "bg-cream ring-maroon/10"
                    )}
                  >
                    <button
                      onClick={() => setOpenFaq(open ? null : i)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 p-6 text-left"
                    >
                      <span className="font-display text-lg leading-snug font-semibold text-ink md:text-xl">
                        {f.q}
                      </span>
                      <span
                        className={cn(
                          "grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300",
                          open ? "rotate-180 bg-crimson text-ivory" : "bg-maroon/10 text-maroon"
                        )}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: EASE }}
                        >
                          <p className="px-6 pb-6 text-sm leading-relaxed text-ink/65 md:text-base">
                            {f.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
