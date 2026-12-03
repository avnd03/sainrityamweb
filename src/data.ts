// ─────────────────────────────────────────────────────────────────────────────
//  SAI NRITYAM ACADEMY — Central content source
//  All copy, SEO metadata, classes, events and media live here.
// ─────────────────────────────────────────────────────────────────────────────
import type { LucideIcon } from "lucide-react";
import {
  Drama,
  MicVocal,
  Guitar,
  Music2,
  Palette,
  Landmark,
  Sparkles,
  CalendarDays,
  GraduationCap,
} from "lucide-react";

// ── Image registry (royalty-free stock photography) ──────────────────────────
const px = (id: number, w = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMG = {
  heroDancer: '/saraswati.png', // bharathanatyam dancer, vibrant attire (portrait)
  dancerTree: '/bharathanatyam-dance.png', // dancer beneath blossoming tree (portrait)
  dancerPose: '/bharathanatyam.png', // stage pose (portrait)
  founder: '/narmatha.jpeg',
  dancerOutdoor: px(30481577),
  dancerSunset: px(28436790), // dancer at sunset (landscape)
  footwork: px(30481585), // ghungroo footwork close-up (landscape)
  stageShow: px(16039776), // classical stage performance, red light (landscape)
  odissiRiver: px(15030440),
  odissiGrace: px(14106725),
  odissiSeated: px(14106714),
  veenaInstrument: '/veena-instrument.png', // ornate veena (portrait)
  veenaGirl: '/veenai-art.jpeg', // child with veena (landscape)
  veenaWoman: px(11822309),
  vocalSinger: '/carnatic-vocal.png', // traditional singer with tabla (portrait)
  singerStage: px(38996331), // vocalist on stage (landscape)
  violinWoman: '/violin.png', // elegant violinist (portrait)
  violinOrch: '/violin-class.png', // violin in orchestra (landscape)
  artKids: px(7025563), // children painting in class (portrait)
  artTable: px(7025567), // kids painting at table (landscape)
  artMasks: px(13418660), // mask painting workshop
  artBear: px(8425693),
  artSupplies: px(33727319),
  templeSunrise: px(37809041), // Brihadeeswarar temple at dawn (landscape)
  templeDetail: px(37862812),
  tablaHands: px(33437393), // percussion being played
  tablaPair: px(16743021),
  sathayam: '/sathayam.jpg',
  navaratri: px(28801383),
} as const;

// ── Site config ───────────────────────────────────────────────────────────────
export const SITE = {
  name: "Sai Nrityam Academy",
  shortName: "Sai Nrityam",
  tagline: "Academy of Fine Arts",
  city: "Thanjavur",
  region: "Tamil Nadu",
  url: "https://sainrityam.in/",
  phone: "+91 95858 10465",
  phoneHref: "tel:+919585810465",
  whatsapp: "https://wa.me/919585810465",
  email: "sainrityam@gmail.com",
  address: "No. 56, Chinthamani, MC Road, Thanjavur, Tamil Nadu 613010",
  hours: "Mon – Sat · 9:00 AM – 7:30 PM",
  hoursNote: "Sundays only for special classes",
  ogImage: px(30481578, 1200),
  founder: "Smt. Narmatha Aravind",
  founderRole: "Founder & Artistic Director",

  // ── Integrations ─────────────────────────────────────────────────────────
  /** GA4 Measurement ID — must match the ID used in the gtag snippet in index.html */
  ga4Id: "G-B70VGK05RL",
  /** No-backend contact form endpoint (FormSubmit). First submission triggers
      a one-time activation email to this inbox — confirm it once to go live. */
  formEndpoint: "https://formsubmit.co/ajax/sainrityam@gmail.com",
};

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/classes", label: "Classes" },
  { to: "/events", label: "Events" },
  { to: "/contact", label: "Contact" },
];

// ── Shadow-DOM SEO metadata (applied per route) ───────────────────────────────
export interface PageSEO {
  title: string;
  description: string;
  keywords: string;
  image?: string;
}

export const SEO = {
  home: {
    title:
      "Sai Nrityam Academy | bharathanatyam, Carnatic Vocal, Veena, Violin & Arts Classes in Thanjavur",
    description:
      "Thanjavur's premier fine arts academy for bharathanatyam dance, Carnatic vocal, Veena, Violin and Arts & Crafts. Expert gurus, small batches and regular stage opportunities. Admissions open — Enroll Today.",
    keywords:
      "bharathanatyam classes Thanjavur, best dance school in Thanjavur, Carnatic vocal classes, Veena classes Tamil Nadu, Violin classes for children, arts and crafts classes, fine arts academy near me, classical dance academy, arangetram training Thanjavur",
  },
  about: {
    title: "About Us — Our Story, Gurus & Values | Sai Nrityam Academy, Thanjavur",
    description:
      "Discover the story of Sai Nrityam Academy, Thanjavur — a gurukulam-style fine arts school preserving the classical arts of Tamil Nadu through bharathanatyam, Carnatic music and traditional art education.",
    keywords:
      "about Sai Nrityam Academy, fine arts school Thanjavur history, bharathanatyam guru Thanjavur, classical arts education Tamil Nadu, gurukulam dance school, Narmatha dance teacher Thanjavur",
  },
  classes: {
    title: "Classes — bharathanatyam, Carnatic Vocal, Veena, Violin & Arts | Sai Nrityam Academy",
    description:
      "Explore fine arts classes at Sai Nrityam Academy, Thanjavur: bharathanatyam, Carnatic vocal, Veena, Violin and Arts & Crafts for ages 4 to adult. Weekend and weekday batches with free trial classes.",
    keywords:
      "dance and music classes Thanjavur, bharathanatyam course, Carnatic music lessons, Veena teacher Thanjavur, violin tutor Tamil Nadu, drawing painting classes for kids Thanjavur, hobby classes Thanjavur",
  },
  events: {
    title: "Events, Arangetrams, Workshops & Annual Day | Sai Nrityam Academy, Thanjavur",
    description:
      "Upcoming cultural events at Sai Nrityam Academy — Vijayadasami admissions, Margazhi recitals, salangai pooja, summer art camps, annual day performances and bharathanatyam arangetrams in Thanjavur.",
    keywords:
      "bharathanatyam arangetram Thanjavur, salangai pooja ceremony, Margazhi isai vizha, Vijayadasami admissions dance school, summer art camp Thanjavur, cultural events Thanjavur, dance annual day",
  },
  contact: {
    title: "Contact & Admissions — Enroll Today | Sai Nrityam Academy, Thanjavur",
    description:
      "Contact Sai Nrityam Academy, Thanjavur for admissions in bharathanatyam, Carnatic vocal, Veena, Violin and Arts & Crafts. Call, WhatsApp or visit our academy at thanjavur. Free trial class available.",
    keywords:
      "Sai Nrityam Academy contact, dance school admission Thanjavur, bharathanatyam fees Thanjavur, music class admission form, fine arts academy phone number, free trial dance class Thanjavur",
  },
} satisfies Record<string, PageSEO>;

// ── Marquee ribbon ────────────────────────────────────────────────────────────
export const MARQUEE_ITEMS = [
  "bharathanatyam",
  "Carnatic Vocal",
  "Veena",
  "Violin",
  "Arts & Crafts",
  "Arangetram Training",
  "Admissions Open",
];

// ── Stats ─────────────────────────────────────────────────────────────────────
export const STATS = [
  { value: 15, suffix: "+", label: "Years of Teaching" },
  { value: 500, suffix: "+", label: "Students Trained" },
  { value: 60, suffix: "+", label: "Stage Performances" },
  { value: 5, suffix: "", label: "Classical Art Forms" },
];

// ── Classes ───────────────────────────────────────────────────────────────────
export interface ClassAccent {
  text: string;
  soft: string;
  solid: string;
  ring: string;
  grad: string;
}

export interface ArtClass {
  slug: string;
  name: string;
  devanagari: string;
  icon: LucideIcon;
  tagline: string;
  excerpt: string;
  keywordsLine: string;
  image: string;
  imageAlt: string;
  imageWide: string;
  imageWideAlt: string;
  accent: ClassAccent;
  age: string;
  duration: string;
  level: string;
  mode: string;
  story: string[];
  learnings: string[];
  levels: { name: string; detail: string }[];
  seo: PageSEO;
}

export const CLASSES: ArtClass[] = [
  {
    slug: "bharathanatyam",
    name: "bharathanatyam",
    devanagari: "भरतनाट्यम्",
    icon: Drama,
    tagline: "The classical dance-drama of Tamil Nadu",
    excerpt:
      "Born in the great temples of Tamil Nadu, bharathanatyam weaves nritta (pure dance), nritya (expression) and natya (drama) into one luminous art. Our students journey from their first adavu to the sacred stage of arangetram.",
    keywordsLine: "bharathanatyam classes in Thanjavur for kids & adults",
    image: IMG.dancerPose,
    imageAlt:
      "Young bharathanatyam student of Sai Nrityam Academy performing a classical dance pose in traditional Thanjavur costume",
    imageWide: IMG.footwork,
    imageWideAlt: "Close-up of bharathanatyam footwork with ghungroo anklets during class at Sai Nrityam Academy, Thanjavur",
    accent: {
      text: "text-crimson",
      soft: "bg-crimson/10",
      solid: "bg-crimson",
      ring: "ring-crimson/30",
      grad: "from-crimson to-saffron",
    },
    age: "Ages 5+",
    duration: "90 min | 2 classes / week",
    level: "Beginner → Arangetram",
    mode: "Studio & Online",
    story: [
      "bharathanatyam is one of the oldest living classical dance traditions in the world, with a lineage that flows through the Natya Shastra and the temple courtyards of the Chola kingdom. At Sai Nrityam Academy, we teach this sacred geometry of movement in its authentic Tanjore character — with crisp adavus, expressive abhinaya and deep bhakti — while keeping every class joyful and child-friendly.",
      "Training begins with the foundations: body conditioning, araimandi posture, tattu adavu and natta adavu, set to live nattuvangam and shlokam. As students grow, they move into jathiswarm, alarippu, sabdham, varnam and thillana, alongside theory, hastas and storytelling from our puranas.",
      "Every dedicated student is guided toward milestones that matter — the Salangai Pooja (ankle-bell ceremony), stage debuts at our annual day, district-level competitions, and ultimately the Arangetram, the cherished first solo performance that marks a dancer's graduation onto the stage.",
    ],
    learnings: [
      "Adavus, araimandi & rhythmic footwork (nritta)",
      "Hastas, bedhas and classical theory from the Natya Shastra",
      "Abhinaya — the art of expression and storytelling",
      "Margam repertoire: alarippu to thillana",
      "Nattuvangam, talam and live-music awareness",
      "Stagecraft, costume & arangetram preparation",
    ],
    levels: [
      { name: "Beginner", detail: "Prayer, posture, warm-ups and the first 12 adavus with talam." },
      { name: "Intermediate", detail: "Alarippu, jathiswarm and the language of hastas and bedhas." },
      { name: "Advanced", detail: "Sabdam, keerthanam, varnam and full margam training." },
      { name: "Arangetram", detail: "One-on-one repertoire polish, orchestra rehearsals and stage readiness." },
    ],
    seo: {
      title: "bharathanatyam Classes in Thanjavur for Kids & Adults | Sai Nrityam Academy",
      description:
        "Learn bharathanatyam in authentic Tanjore style at Sai Nrityam Academy, Thanjavur. Adavus to arangetram training for ages 4+. Small batches, live music, stage opportunities. Enroll Today.",
      keywords:
        "bharathanatyam classes Thanjavur, bharathanatyam dance school, Tanjore style bharathanatyam, arangetram training, salangai pooja, classical dance for kids Tamil Nadu, adavu class near me",
      image: IMG.dancerPose,
    },
  },
  {
    slug: "carnatic-vocal",
    name: "Carnatic Vocal",
    devanagari: "कर्नाटकसंगीतम्",
    icon: MicVocal,
    tagline: "The melodic soul of South India",
    excerpt:
      "From Sarali Varisai to soulful keerthanams of the Trinity, our vocal program trains the voice, the ear and the heart. Students learn raga, talam and manodharma in the true guru–shishya tradition.",
    keywordsLine: "Carnatic vocal music classes in Thanjavur",
    image: IMG.vocalSinger,
    imageAlt:
      "Carnatic vocal student singing classical raga with tanpura accompaniment at Sai Nrityam Academy, Thanjavur",
    imageWide: IMG.singerStage,
    imageWideAlt: "Vocalist performing Carnatic music on stage during a Sai Nrityam Academy recital in Thanjavur",
    accent: {
      text: "text-saffron",
      soft: "bg-saffron/10",
      solid: "bg-saffron",
      ring: "ring-saffron/30",
      grad: "from-saffron to-amberglow",
    },
    age: "Ages 5+",
    duration: "90 min | 2 classes / week",
    level: "Beginner → Concert",
    mode: "Studio & Online",
    story: [
      "Carnatic music is among the oldest and richest classical traditions on earth — an ocean of ragas, intricate talams and compositions immortalised by Tyagaraja, Muthuswami Dikshitar and Syama Sastri in this very region of Thanjavur. Learning it is not just music education; it is a way of breathing, listening and feeling.",
      "Our vocal curriculum follows a structured, exam-aligned path: swara exercises (Sarali, Jantai, Alankaram), Geetham, Swarajathi, Varnam and Keerthanam, reinforced with shruti training on the tanpura, talam practice, and gentle voice culture suited to young voices.",
      "Students regularly perform at the academy's bhajan sessions, Margazhi recitals and festivals. Advanced learners explore manodharma — alapana, neraval and kalpana swaras — the thrilling improvisational heart of Carnatic music.",
    ],
    learnings: [
      "Voice culture, breath control & shruti alignment",
      "Sarali varisai to alankaram in all melakarta-derived ragas",
      "Geetham, swarajathi, varnam & keerthanam repertoire",
      "Talam mastery — adi, rupaka, khanda chapu and more",
      "Manodharma: alapana, neraval & kalpana swaras",
      "Concert repertoire for stage & Margazhi recitals",
    ],
    levels: [
      { name: "Beginner", detail: "Swaras, shruti and sarali/jantai varisais with basic talam." },
      { name: "Intermediate", detail: "Alankaram, geetham, swarajathi and simple keerthanams." },
      { name: "Advanced", detail: "Varnams, kritis of the Trinity and concert discipline." },
      { name: "Performance", detail: "Manodharma training, stage repertoire and recital preparation." },
    ],
    seo: {
      title: "Carnatic Vocal Music Classes in Thanjavur | Sai Nrityam Academy",
      description:
        "Carnatic vocal training in Thanjavur for children and adults — varisai to varnam, keerthanam and manodharma. Learn ragas and talams with dedicated gurus at Sai Nrityam Academy. Free trial class.",
      keywords:
        "Carnatic vocal classes Thanjavur, carnatic music lessons for kids, vocal music teacher Thanjavur, learn ragas Tamil Nadu, best music school Thanjavur, varnam keerthanam training",
      image: IMG.vocalSinger,
    },
  },
  {
    slug: "veena",
    name: "Veena",
    devanagari: "वीणा",
    icon: Guitar,
    tagline: "The instrument of Goddess Saraswati",
    excerpt:
      "The Saraswati Veena — Thanjavur's own gift to the world — sings through our classrooms. Students learn plucking technique, gamakas and repertoire on this majestic instrument of heritage craftsmanship.",
    keywordsLine: "Veena classes in Thanjavur, Tamil Nadu",
    image: IMG.veenaInstrument,
    imageAlt:
      "Ornately carved Thanjavur Saraswati veena used for classical music training at Sai Nrityam Academy",
    imageWide: IMG.veenaGirl,
    imageWideAlt: "Young student in traditional attire practising the veena at Sai Nrityam Academy, Thanjavur",
    accent: {
      text: "text-peacock",
      soft: "bg-peacock/10",
      solid: "bg-peacock",
      ring: "ring-peacock/30",
      grad: "from-peacock to-maroon",
    },
    age: "Ages 10+",
    duration: "90 min | 2 classes / week",
    level: "Beginner → Concert",
    mode: "Studio & Online",
    story: [
      "Nowhere in the world does the veena belong more naturally than in Thanjavur. The legendary Thanjavur Saraswati veena — a GI-tagged craft carved from a single jackwood log — has echoed through this city's temples and courts for centuries. Learning veena here is not a hobby; it is an inheritance.",
      "Our program starts with posture, string knowledge and basic plucking (meet) technique, progressing through swara exercises, geethams, varnams and kritis. Emphasis is placed on the instrument's signature gamakas — the graceful oscillations that give Carnatic music its soul.",
      "Students are encouraged to listen deeply, maintain their instruments with reverence, and perform early — at bhajan evenings, school recitals and the academy stage. Advanced students receive accompaniment and solo concert training.",
    ],
    learnings: [
      "Posture, string tuning & instrument care",
      "Plucking (meet) technique and finger strengthening",
      "Gamakas — the art of oscillation on frets",
      "Geetham, varnam & kriti repertoire",
      "Playing with shruti box, talam and lyrics awareness",
      "Solo and accompaniment concert skills",
    ],
    levels: [
      { name: "Beginner", detail: "Posture, tuning, basic plucking and open-string swaras." },
      { name: "Intermediate", detail: "Geethams and simple varnams with gamaka work." },
      { name: "Advanced", detail: "Kritis, alapana exploration and speed with clarity." },
      { name: "Performance", detail: "Concert repertoires, accompaniment and stage projection." },
    ],
    seo: {
      title: "Veena Classes in Thanjavur — Learn the Saraswati Veena | Sai Nrityam Academy",
      description:
        "Learn the Thanjavur Saraswati veena at Sai Nrityam Academy. Veena classes for children and adults covering technique, gamakas, varnams and kritis. Studio & online batches. Book a free trial.",
      keywords:
        "Veena classes Thanjavur, learn veena Tamil Nadu, Saraswati veena training, veena teacher near me, instrumental music classes Thanjavur, Thanjavur veena craft",
      image: IMG.veenaInstrument,
    },
  },
  {
    slug: "violin",
    name: "Violin",
    devanagari: "वाद्यम्",
    icon: Music2,
    tagline: "Bowing strings, Western grace & Carnatic heart",
    excerpt:
      "The violin entered the Carnatic stage two centuries ago and never left. Our students learn both Carnatic bowing vocabulary and Western fundamentals, building a versatile, expressive technique.",
    keywordsLine: "Violin classes in Thanjavur for beginners",
    image: IMG.violinWoman,
    imageAlt:
      "Student practising Carnatic violin during an evening music class at Sai Nrityam Academy, Thanjavur",
    imageWide: IMG.violinOrch,
    imageWideAlt: "Violinist performing in a group recital organised by Sai Nrityam Academy, Thanjavur",
    accent: {
      text: "text-violetraj",
      soft: "bg-violetraj/10",
      solid: "bg-violetraj",
      ring: "ring-violetraj/30",
      grad: "from-violetraj to-crimson",
    },
    age: "Ages 10+",
    duration: "90 min | 2 classes / week",
    level: "Beginner → Concert",
    mode: "Studio & Online",
    story: [
      "Few instruments travel between worlds as gracefully as the violin. Adopted into Carnatic music in the era of the Thanjavur Quartet, it is today the principal accompanying voice of every classical concert — and a dazzling solo instrument in its own right.",
      "Our violin program builds correct hold, bow grip and intonation from day one. Beginners work through open-string bowings, swara patterns and simple varisais; intermediate students take up geethams and varnams; advanced learners refine gamaka-rich bowing, kriti repertoire and the art of accompanying vocalists and dancers.",
      "Whether a child dreams of the orchestra or the kutcheri stage, we shape well-rounded violinists — with regular ensemble sessions, listening clubs and performance opportunities at academy recitals.",
    ],
    learnings: [
      "Correct hold, bow grip & posture fundamentals",
      "Intonation, scales and swara patterns on strings",
      "Carnatic bowing vocabulary and gamaka technique",
      "Geetham, varnam & kriti repertoire",
      "Western notation basics & ensemble skills",
      "Accompaniment training for concert stages",
    ],
    levels: [
      { name: "Beginner", detail: "Hold, bowing discipline, open strings and first varisais." },
      { name: "Intermediate", detail: "Geethams, simple varnams and two-octave facility." },
      { name: "Advanced", detail: "Kritis, gamakas and speed with tonal beauty." },
      { name: "Performance", detail: "Accompaniment art, solo repertoire and recital work." },
    ],
    seo: {
      title: "Violin Classes in Thanjavur for Kids & Adults | Sai Nrityam Academy",
      description:
        "Violin classes in Thanjavur with Carnatic and Western fundamentals — bowing, intonation, varnams, kritis and accompaniment training at Sai Nrityam Academy. Ages 5+. Free trial class available.",
      keywords:
        "Violin classes Thanjavur, carnatic violin lessons, violin teacher for kids Tamil Nadu, learn violin Thanjavur, western violin basics, music instrument classes near me",
      image: IMG.violinWoman,
    },
  },
  {
    slug: "arts-crafts",
    name: "Arts & Crafts",
    devanagari: "कला",
    icon: Palette,
    tagline: "Little hands, big imaginations",
    excerpt:
      "From pencil shading to Tanjore-inspired painting, paper craft to festival décor — our art studio lets children explore colour, texture and India's glorious craft traditions, one joyful weekend at a time.",
    keywordsLine: "Drawing, painting & craft classes in Thanjavur",
    image: IMG.artKids,
    imageAlt:
      "Children painting with watercolours in the arts and crafts studio of Sai Nrityam Academy, Thanjavur",
    imageWide: IMG.artMasks,
    imageWideAlt: "Kids enjoying a traditional mask painting craft workshop at Sai Nrityam Academy",
    accent: {
      text: "text-pinkbloom",
      soft: "bg-pinkbloom/10",
      solid: "bg-pinkbloom",
      ring: "ring-pinkbloom/30",
      grad: "from-pinkbloom to-saffron",
    },
    age: "Ages 4+",
    duration: "90 min | 2 classes / week",
    level: "Explorer → Artist",
    mode: "Studio",
    story: [
      "Every child is born an artist — our studio simply keeps that spark alive. The Arts & Crafts program at Sai Nrityam Academy is a vibrant, hands-on journey through drawing, painting and making, designed specially for young creators in Thanjavur.",
      "Children begin with motor-skill friendly drawing, colouring and paper craft, then graduate to watercolours, oil pastels, acrylic work, clay modelling and mixed-media projects. What makes our studio unique is its cultural soul: kolam geometry, Madhubani patterns, Tanjore-style motifs and festival crafts (Navaratri golu dolls, Pongal pot painting, Deepavali décor) are woven into the calendar.",
      "Finished works are exhibited at the academy annual day and inter-school competitions. Parents tell us the class their child refuses to miss is this one.",
    ],
    learnings: [
      "Drawing fundamentals — shapes, shading & perspective",
      "Watercolour, oil pastel & acrylic painting techniques",
      "Paper craft, origami, clay & mixed-media making",
      "Indian folk arts: kolam, Madhubani & Tanjore motifs",
      "Festival crafts — golu, décor & handmade gifting",
      "Art exhibition & competition preparation",
    ],
    levels: [
      { name: "Explorer (3.5–6)", detail: "Play-based drawing, colouring, tearing, sticking and clay." },
      { name: "Creator (7–10)", detail: "Watercolours, pastels, folk motifs and craft projects." },
      { name: "Artist (11+)", detail: "Acrylics, composition, Tanjore-style work and portfolios." },
      { name: "Workshops", detail: "Holiday camps, festival specials and parent–child sessions." },
    ],
    seo: {
      title: "Arts & Crafts Classes in Thanjavur for Kids | Drawing & Painting | Sai Nrityam Academy",
      description:
        "Fun arts and crafts classes for kids in Thanjavur — drawing, painting, clay, Tanjore-style art and festival crafts at Sai Nrityam Academy. Weekend batches, exhibitions & summer camps. Join today.",
      keywords:
        "arts and crafts classes Thanjavur, drawing class for kids Thanjavur, painting classes children, summer art camp Tamil Nadu, Tanjore painting basics, craft workshop Thanjavur",
      image: IMG.artKids,
    },
  },
];

// ── Why choose us / values ────────────────────────────────────────────────────
export interface Value {
  icon: LucideIcon;
  title: string;
  text: string;
}
export const VALUES: Value[] = [
  {
    icon: Landmark,
    title: "Authentic Tradition",
    text: "Taught in the guru–shishya parampara, faithful to the Tanjore style of dance and the Carnatic concert tradition.",
  },
  {
    icon: GraduationCap,
    title: "Structured Curriculum",
    text: "Level-wise syllabi aligned with grade examinations — from first adavu to arangetram, and varisai to varnam.",
  },
  {
    icon: Sparkles,
    title: "Small Batches",
    text: "Limited seats per batch ensure every child receives personal attention, correction and encouragement.",
  },
  {
    icon: CalendarDays,
    title: "Stage Opportunities",
    text: "Annual day, Margazhi recitals, temple festivals and competitions — students grow into confident performers.",
  },
];

// ── Timeline (about) ──────────────────────────────────────────────────────────
export const TIMELINE = [
  {
    year: "2014",
    title: "A living room, seven students",
    text: "Sai Nrityam begins as evening bharathanatyam classes in a Thanjavur home, with a handful of eager children.",
  },
  {
    year: "2017",
    title: "The academy finds its home",
    text: "A dedicated studio opens on Gandhiji Road; Carnatic vocal and Veena classes join the family.",
  },
  {
    year: "2020",
    title: "Art goes online",
    text: "Hybrid classes launch, carrying Tanjore tradition to students far beyond the city — across India and overseas.",
  },
  {
    year: "2022",
    title: "First arangetram cohort",
    text: "Our first students step onto the stage for their arangetrams — a tearful, triumphant milestone for the academy.",
  },
  {
    year: "2024",
    title: "The arts studio blooms",
    text: "Violin and the much-loved Arts & Crafts studio open, completing our five-art family tree.",
  },
  {
    year: "Today",
    title: "500+ artists and counting",
    text: "Children, teens and adults train with us each week — beginner to pre-arangetram — with stages that grow with them.",
  },
];

// ── Events ────────────────────────────────────────────────────────────────────
export interface AcademyEvent {
  id: string;
  title: string;
  category: string;
  categoryIcon: LucideIcon;
  day: string;
  month: string;
  year?: string;
  time: string;
  venue: string;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const EVENTS: AcademyEvent[] = [
  {
    id: "navarathri-vizha",
    title: "Navaratrhri Vizha",
    category: "Performance",
    categoryIcon: CalendarDays,
    day: "18",
    month: "Oct",
    year: "2026",
    time: "6.00 PM",
    venue: "Veera Saiva Madam, Kumbakonam",
    description:
      "A performance of our senior students during navarathri",
    image: IMG.navaratri,
    imageAlt: "bharathanatyam dancer in abhinaya expression at sunset — abhinaya masterclass at Sai Nrityam Academy",
  },
  {
    id: "navarathri-vizha",
    title: "Navaratrhri Vizha",
    category: "Performance",
    categoryIcon: CalendarDays,
    day: "19",
    month: "Oct",
    year: "2026",
    time: "6.00 PM",
    venue: "Athikalathu Alangara Maligai, Thanjavur",
    description:
      "A performance of our senior students during navarathri",
    image: IMG.navaratri,
    imageAlt: "bharathanatyam dancer in abhinaya expression at sunset — abhinaya masterclass at Sai Nrityam Academy",
  },
  {
    id: "vijayadasami-admissions",
    title: "Vijayadasami Admissions & Aksharabyasam",
    category: "Admissions",
    categoryIcon: Sparkles,
    day: "20",
    month: "Oct",
    year: "2026",
    time: "9:00 AM – 6:00 PM",
    venue: "Sai Nrityam Academy, Thanjavur",
    description:
      "The most auspicious day of the year to begin a new art. Join our open house to meet the gurus, tour the studios, watch live student demos and enrol with special Vijayadasami blessings and fee concessions. Limited seats across all five disciplines.",
    image: IMG.templeSunrise,
    imageAlt:
      "Brihadeeswarar temple in Thanjavur at sunrise on the auspicious Vijayadasami admissions day at Sai Nrityam Academy",
    featured: true,
  },
  {
    id: "nritya-sangamam-annual-day",
    title: "Nritya Sangamam — Annual Day 2026",
    category: "Performance",
    categoryIcon: CalendarDays,
    day: "20",
    month: "Oct",
    year: "2026",
    time: "5:30 PM",
    venue: "Sai Nrityam Academy",
    description:
      "The grandest evening of our year — our students performing dance, vocal and instruments present a themed margam, group vignettes and an art exhibition by our young painters. Open to all art-loving families of Thanjavur.",
    image: IMG.stageShow,
    imageAlt: "Sai Nrityam Academy students performing a group classical dance at the annual day Nritya Sangamam",
  },
  {
    id: "sathaya-vizha-bharathanatyam",
    title: "Rajarajan Sathaya Vizha '26",
    category: "Performance",
    categoryIcon: Sparkles,
    day: "21",
    month: "Oct",
    year: "2026",
    time: "6:00 PM",
    venue: "Thanjai Peruvudayaar Thirukovil (Big Temple)",
    description:
      "A live performance of 1000 Bharatanatyam dancers performing the programme to commemorate the 1,040th birth anniversary of emperor Raja Raja Chola at Thanjai Peruvudayaar Thirukovil (Big Temple)",
    image: IMG.sathayam,
    imageAlt:
      "Rajarajan Sathaya vizha 2026",
  },
  {
    id: "salangai-pooja",
    title: "Salangai Pooja Ceremony — Batch of 2026",
    category: "Ceremony",
    categoryIcon: Drama,
    day: "24",
    month: "Oct",
    year: "2026",
    time: "06:00 PM",
    venue: "South Zone Cultural Center, Thanjavur",
    description:
      "A sacred milestone: our senior bharathanatyam students receive their salangai (ankle bells) from their guru with prayers, first adavu offerings and family blessings — the traditional gateway to the stage.",
    image: IMG.footwork,
    imageAlt: "Salangai worn by a bharathanatyam student during the Salangai Pooja ceremony",
  },
];

export const GALLERY = [
  { src: IMG.stageShow, alt: "Group classical dance performance by Sai Nrityam Academy students on stage in Thanjavur", caption: "Nritya Sangamam 2025" },
  { src: IMG.odissiRiver, alt: "Student dancer in traditional costume performing outdoors during the Thanjavur heritage festival", caption: "Heritage Festival" },
  { src: IMG.veenaGirl, alt: "Young veena student performing at the Margazhi student recital series", caption: "Margazhi Recital" },
  { src: IMG.artMasks, alt: "Children painting masks during the academy craft workshop", caption: "Craft Carnival" },
  { src: IMG.tablaHands, alt: "Mridangam accompaniment at a student arangetram in Thanjavur", caption: "Arangetram Season" },
  { src: IMG.odissiSeated, alt: "Classical dancer in seated pose at an academy outdoor showcase", caption: "Kovil Courtyard" },
];

// ── Testimonials ──────────────────────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    quote:
      "Best school to learn Bharathanatyam in Thanjavur. Miss Narmatha's way of teaching is so good and very kind to the kids. The classroom ambience is lovely — highly recommended for new children.",
    name: "Vijaya Lakshmi R.",
    role: "Parent · bharathanatyam",
    stars: 5,
  },
  {
    quote:
      "My daughter is learning both vocal and Bharathanatyam here. A good and safe school where discipline and love go together. She counts the days to every class.",
    name: "Valli Selvaraj",
    role: "Parent · Vocal & Dance",
    stars: 5,
  },
  {
    quote:
      "The teachers treat the arts with real devotion. Within a year, my son went from shy beginner to performing a full varnam piece on stage. The stage exposure here is unmatched in Thanjavur.",
    name: "Aravind Manoharan",
    role: "Parent · Violin",
    stars: 5,
  },
  {
    quote:
      "I joined the adult veena batch at 34, thinking it was too late. The gurus never made me feel that way for a moment. Learning this divine instrument has changed my life.",
    name: "Deepa S.",
    role: "Adult Student · Veena",
    stars: 5,
  },
];

// ── FAQs ──────────────────────────────────────────────────────────────────────
export const FAQS = [
  {
    q: "What is the right age to start bharathanatyam or music?",
    a: "Children can begin bharathanatyam from age 4 and Carnatic vocal from age 5, when attention and motor skills have settled. Veena and Violin usually begin from 5–6. Our Arts & Crafts studio welcomes little ones from 3½. There is no upper age — our adult batches are among our happiest!",
  },
  {
    q: "Do you offer a free trial class before admission?",
    a: "Yes. Every prospective student receives one free trial class in the discipline of their choice, plus a short counselling session with the guru to understand the child's interests. Simply call, WhatsApp or fill the contact form to book yours.",
  },
  {
    q: "Will my child get opportunities to perform on stage?",
    a: "Absolutely — stage confidence is core to our method. Students perform at the annual day Nritya Sangamam, the Margazhi recital series, temple festivals, inter-school competitions, and ceremonies such as Salangai Pooja. Senior bharathanatyam students are guided all the way to their arangetram.",
  },
  {
    q: "Do you prepare students for grade examinations?",
    a: "Yes. Our syllabi are aligned with recognised grade-examination frameworks for bharathanatyam, Carnatic vocal, veena and violin. Certificates are optional but encouraged, and we conduct mock assessments each term.",
  },
  {
    q: "Are online or weekend classes available?",
    a: "Yes. All theory-compatible disciplines offer online batches for students outside Thanjavur, and weekend morning/evening batches run for school-going children. Timings vary by level — contact us for the current schedule.",
  },
  {
    q: "What are the fees for the classes?",
    a: "Fees depend on the discipline, level and mode (studio/online). We keep them affordable for Thanjavur families, with sibling concessions and Vijayadasami admission offers. Please call or WhatsApp us for the current fee card — we have no hidden charges.",
  },
];

// ── Sanskrit accents ──────────────────────────────────────────────────────────
export const SHLOKA = {
  dev: "यतो हस्तस्ततो दृष्टिः — यतो दृष्टिस्ततो मनः",
  translation: "Where the hand goes, the eyes follow; where the eyes go, the mind follows.",
  source: "Abhinaya Darpanam",
};

// ── Helper SEO for detail pages ───────────────────────────────────────────────
export const classBySlug = (slug?: string) => CLASSES.find((c) => c.slug === slug);
