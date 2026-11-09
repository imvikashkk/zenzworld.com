export const CONTACT_EMAIL = "hello@zenzworld.com";

export const TAGLINE = "Entertainment and Media Services";

export function mailto(subject: string, body?: string) {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${CONTACT_EMAIL}?${params.join("&")}`;
}

export const navLinks = [
  { label: "Production", href: "#production" },
  { label: "OTT & Streaming", href: "#streaming" },
  { label: "Marketing & Licensing", href: "#marketing" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export const practices = {
  production: {
    id: "production",
    label: "Production",
    summary: "Films, web series, video and audio-visual content.",
    accent: "text-magenta",
    border: "hover:border-magenta",
    heading: "Stories made for every screen.",
    intro:
      "From the first draft to the final master, we develop, shoot and finish content for cinema, OTT, television and social.",
    cta: "Discuss a production",
    subject: "Production enquiry",
    offers: [
      {
        name: "Films",
        detail: "Feature films, short films, documentaries and brand films.",
      },
      {
        name: "Web Series",
        detail: "Episodic shows developed and produced for OTT and digital platforms.",
      },
      {
        name: "Video",
        detail: "Music videos, ad films, promos and branded content.",
      },
      {
        name: "Post-Production",
        detail: "Editing, colour, sound, music and graphics, including footage you bring.",
      },
    ],
  },
  streaming: {
    id: "streaming",
    label: "OTT & Streaming",
    summary: "OTT operations, broadcasting, streaming and distribution.",
    accent: "text-cyan",
    border: "hover:border-cyan",
    heading: "Content on air, on demand, everywhere.",
    intro:
      "We run digital entertainment platforms, broadcast live and get finished content distributed to the screens where audiences watch.",
    cta: "Talk about streaming",
    subject: "OTT and streaming enquiry",
    offers: [
      {
        name: "OTT Operations",
        detail: "Catalogue, programming, publishing and day-to-day running of OTT platforms.",
      },
      {
        name: "Live Streaming",
        detail: "Multi-camera broadcasts of shows, concerts, events and launches.",
      },
      {
        name: "Broadcasting",
        detail: "Content packaged and delivered for television and digital channels.",
      },
      {
        name: "Distribution",
        detail: "Audio-visual content placed on OTT, YouTube, TV and partner platforms.",
      },
    ],
  },
  marketing: {
    id: "marketing",
    label: "Marketing & Licensing",
    summary: "Advertising, promotions, licensing, publishing and consultancy.",
    accent: "text-violet",
    border: "hover:border-violet",
    heading: "Get the audience. Grow the value.",
    intro:
      "We promote releases, run media campaigns and help content owners license, publish and plan their entertainment business.",
    cta: "Plan a release",
    subject: "Marketing and licensing enquiry",
    offers: [
      {
        name: "Advertising",
        detail: "Media planning and paid campaigns across digital, social and TV.",
      },
      {
        name: "Promotions",
        detail: "Trailers, launch campaigns, social content and publicity for releases.",
      },
      {
        name: "Licensing",
        detail: "Content rights licensed to OTT platforms, broadcasters and partners.",
      },
      {
        name: "Publishing",
        detail: "Music, video and digital content published and managed across platforms.",
      },
      {
        name: "Consultancy",
        detail: "Advice on content strategy, platform launches and entertainment projects.",
      },
    ],
  },
} as const;

/** The firm's registered lines of business, in the order they are stated. */
export const businessLines = [
  {
    title: "Digital Entertainment and OTT Platform Operations",
    detail: "Catalogue, programming and day-to-day running of OTT platforms.",
    icon: "tv",
    href: "#streaming",
    tone: "from-[#2fdcff] to-[#4d7dff]",
  },
  {
    title: "Film, Web Series and Video Production",
    detail: "Feature films, shorts, episodic shows, music videos and ad films.",
    icon: "clapper",
    href: "#production",
    tone: "from-[#f07bff] to-[#a24dff]",
  },
  {
    title: "Audio-Visual Content Creation and Distribution",
    detail: "Content created, finished and delivered to every platform.",
    icon: "wave",
    href: "#production",
    tone: "from-[#a24dff] to-[#4d7dff]",
  },
  {
    title: "Digital Media, Broadcasting and Online Streaming Services",
    detail: "Live and on-demand streams, broadcasts and digital channels.",
    icon: "broadcast",
    href: "#streaming",
    tone: "from-[#2fdcff] to-[#a24dff]",
  },
  {
    title: "Advertising, Promotions and Media Marketing",
    detail: "Trailers, launch campaigns and paid media that bring viewers.",
    icon: "megaphone",
    href: "#marketing",
    tone: "from-[#a98bff] to-[#f07bff]",
  },
  {
    title: "Content Licensing, Publishing and Entertainment Consultancy",
    detail: "Rights, publishing and advice for content owners and platforms.",
    icon: "license",
    href: "#marketing",
    tone: "from-[#4d7dff] to-[#f07bff]",
  },
] as const;

export type BusinessIcon = (typeof businessLines)[number]["icon"];

/** Poster tiles shown in the hero's "browse" row. */
export const heroRow = [
  { title: "Films", tag: "Production", href: "#production", tone: "from-[#f07bff] via-[#8a3df0] to-[#1a0f4a]", icon: "clapper" },
  { title: "Web Series", tag: "Production", href: "#production", tone: "from-[#a24dff] via-[#4d2be0] to-[#0f0b2e]", icon: "tv" },
  { title: "Live Streaming", tag: "Streaming", href: "#streaming", tone: "from-[#e5234f] via-[#8a3df0] to-[#0f0b2e]", icon: "broadcast" },
  { title: "OTT Operations", tag: "Streaming", href: "#streaming", tone: "from-[#2fdcff] via-[#4d7dff] to-[#0f0b2e]", icon: "tv" },
  { title: "Promotions", tag: "Marketing", href: "#marketing", tone: "from-[#a98bff] via-[#a24dff] to-[#1a0f4a]", icon: "megaphone" },
  { title: "Licensing", tag: "Licensing", href: "#marketing", tone: "from-[#4d7dff] via-[#2a1680] to-[#07051a]", icon: "license" },
] as const;

export const allServices = [
  "Films",
  "Web Series",
  "Video",
  "Post-Production",
  "OTT Operations",
  "Live Streaming",
  "Broadcasting",
  "Distribution",
  "Advertising",
  "Promotions",
  "Licensing",
  "Publishing",
  "Consultancy",
];

export const facts = [
  { value: String(businessLines.length), label: "business lines" },
  { value: "3", label: "practices" },
  { value: "1", label: "team" },
];

export const scenarios = [
  {
    title: "You have a script or a show idea",
    detail: "You need it developed, shot and finished to a standard platforms will accept.",
    services: ["Films", "Web Series", "Post-Production"],
  },
  {
    title: "You're launching or running an OTT platform",
    detail: "You need a catalogue, a programming plan and a team to keep it running.",
    services: ["OTT Operations", "Licensing", "Consultancy"],
  },
  {
    title: "Your release needs an audience",
    detail: "The film, series or song is ready. Now people have to find it and watch it.",
    services: ["Promotions", "Advertising", "Distribution"],
  },
  {
    title: "You have a live event or a show",
    detail: "You want it broadcast live, then cut into content you can keep publishing.",
    services: ["Live Streaming", "Broadcasting", "Video"],
  },
];

export const comparison = [
  {
    vendors: "The production house, the platform and the agency each need a separate brief.",
    studio: "You brief one team, once.",
  },
  {
    vendors: "Content is finished before anyone plans where it will stream.",
    studio: "Distribution is planned before the first shot.",
  },
  {
    vendors: "Promotion starts after release, with whatever footage is left.",
    studio: "Trailers and promos are planned into the shoot.",
  },
];

export const processSteps = [
  {
    title: "Brief",
    detail: "You tell us the idea, the audience, the deadline and what already exists.",
  },
  {
    title: "Plan",
    detail: "We return a scope, schedule and budget, so you can decide before work begins.",
  },
  {
    title: "Produce",
    detail: "We shoot, edit and package the content, sharing cuts with you for review.",
  },
  {
    title: "Release and grow",
    detail: "It goes live on the right platforms, then we promote it and track how it performs.",
  },
];

export const engagements = [
  {
    title: "One title",
    detail: "A film, a series, a music video or a live event, with a clear start and finish.",
    examples: "Short film, web series season, concert stream",
  },
  {
    title: "Ongoing operations",
    detail: "Work that continues month to month, with the same team looking after it.",
    examples: "OTT platform operations, channel publishing, media campaigns",
  },
  {
    title: "Full release",
    detail: "Production, distribution and promotion planned together around one release.",
    examples: "Series, trailer campaign and platform launch",
  },
];

export const faqs = [
  {
    question: "What does Zenz World do?",
    answer:
      "Zenz World provides entertainment and media services: OTT platform operations, film, web series and video production, audio-visual content creation and distribution, broadcasting and online streaming, advertising and media marketing, and content licensing, publishing and entertainment consultancy.",
  },
  {
    question: "Do I have to hire you for everything?",
    answer:
      "No. You can hire us for a single service, such as editing, a live stream or a promotional campaign, and add others later if they make sense.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "It depends on the scope. Send us a brief and we'll come back with a quote, so you know the cost before any work begins.",
  },
  {
    question: "Can you get our content onto OTT platforms?",
    answer:
      "Yes. We prepare content to platform specifications and handle distribution and licensing conversations with OTT platforms, broadcasters and partners.",
  },
  {
    question: "Can you work with footage or titles we already have?",
    answer:
      "Yes. We finish footage you bring, and we can help you license, publish and promote an existing content library.",
  },
  {
    question: "What should I include in my brief?",
    answer:
      "What you want to make or release, who it's for, when you need it and anything you already have. A few lines is enough to start the conversation.",
  },
];
