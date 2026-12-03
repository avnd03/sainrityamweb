import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, ArrowUpRight, Heart } from "lucide-react";
import { NAV, SITE, CLASSES } from "../data";
import { LotusMark, Marquee } from "./ui";

const iconProps = { className: "h-4 w-4", fill: "none", stroke: "currentColor", strokeWidth: 1.8 } as const;

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <path d="M15 3.5h2.5V7H15a1.5 1.5 0 0 0-1.5 1.5V11H17l-.5 3.5h-3V21h-3.5v-6.5H7.5V11H10V8.5A5 5 0 0 1 15 3.5Z" />
    </svg>
  );
}
function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" {...iconProps}>
      <rect x="2.5" y="6" width="19" height="12" rx="3.5" />
      <path d="M10.5 9.75v4.5L14.5 12l-4-2.25Z" fill="currentColor" stroke="currentColor" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-oxblood text-ivory">
      <div className="kolam-light absolute inset-0" aria-hidden="true" />

      {/* Ribbon */}
      <div className="relative border-y border-ivory/10 bg-gradient-to-r from-maroon/60 via-crimson/40 to-saffron/30 py-4 text-ivory/85">
        <Marquee
          items={[
            "Bharatanatyam",
            "Carnatic Vocal",
            "Veena",
            "Violin",
            "Arts & Crafts",
            "Thanjavur, Tamil Nadu",
          ]}
          className="text-ivory/80"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pt-16 pb-10 md:px-8 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-3" aria-label="Sai Nrityam Academy — Home">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-crimson to-saffron text-ivory">
                <LotusMark className="h-7 w-7" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-2xl font-bold">
                  Sai <span className="text-amberglow">Nrityam</span>
                </span>
                <span className="text-[9px] font-bold tracking-[0.32em] text-ivory/50 uppercase">
                  Academy · Thanjavur
                </span>
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ivory/60">
              A gurukulam-style fine arts academy in the heart of Thanjavur, nurturing the next
              generation of dancers, musicians and artists in the classical traditions of Tamil Nadu.
            </p>
            <div className="flex items-center gap-3">
              {[
                { Icon: InstagramIcon, href: "https://www.instagram.com/sainrityam", label: "Instagram" },
                { Icon: FacebookIcon, href: "https://www.facebook.com/sainrityamacademy", label: "Facebook" },
                { Icon: YoutubeIcon, href: "https://www.youtube.com/@sainrityamacademy", label: "YouTube" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Sai Nrityam Academy on ${label}`}
                  className="grid h-10 w-10 place-items-center rounded-full border border-ivory/20 text-ivory/70 transition-all duration-300 hover:border-amberglow hover:bg-amberglow/10 hover:text-amberglow"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer quick links">
            <h3 className="font-display mb-5 text-lg font-semibold text-amberglow">Explore</h3>
            <ul className="flex flex-col gap-3 text-sm">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-1 text-ivory/60 transition-colors hover:text-amberglow"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Classes */}
          <nav aria-label="Footer class links">
            <h3 className="font-display mb-5 text-lg font-semibold text-amberglow">Our Classes</h3>
            <ul className="flex flex-col gap-3 text-sm">
              {CLASSES.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/classes/${c.slug}`}
                    className="group inline-flex items-center gap-1 text-ivory/60 transition-colors hover:text-amberglow"
                  >
                    {c.name} Classes
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-display mb-5 text-lg font-semibold text-amberglow">Reach Us</h3>
            <ul className="flex flex-col gap-4 text-sm text-ivory/60">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amberglow" />
                <span>{SITE.address}</span>
              </li>
              <li>
                <a href={SITE.phoneHref} className="flex items-center gap-3 transition-colors hover:text-amberglow">
                  <Phone className="h-4 w-4 shrink-0 text-amberglow" /> {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 transition-colors hover:text-amberglow">
                  <Mail className="h-4 w-4 shrink-0 text-amberglow" /> {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amberglow" />
                <span>
                  {SITE.hours}
                  <br />
                  <span className="text-ivory/40">{SITE.hoursNote}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Watermark */}
        <div className="pointer-events-none mt-16 overflow-hidden" aria-hidden="true">
          <p className="font-display text-center text-[18vw] leading-[0.85] font-bold tracking-tight text-ivory/[0.045] select-none lg:text-[10rem]">
            Sai Nrityam
          </p>
        </div>

        <div className="mt-4 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-6 text-xs text-ivory/45 md:flex-row">
          <p>
            © {year} {SITE.name}. All rights reserved. · Bharatanatyam, Carnatic Vocal, Veena,
            Violin & Arts Classes in Thanjavur, Tamil Nadu.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Crafted with <Heart className="h-3.5 w-3.5 fill-crimson text-crimson" /> and devotion in
            Thanjavur
          </p>
        </div>
      </div>
    </footer>
  );
}
