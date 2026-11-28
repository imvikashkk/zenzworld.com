export const CONTACT_EMAIL = "hello@zenzworld.com";

export const TAGLINE = "Digital Media, Content and Technology";

export function mailto(subject: string, body?: string) {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${CONTACT_EMAIL}?${params.join("&")}`;
}

export const navLinks = [
  { label: "Content", href: "#production" },
  { label: "Streaming", href: "#streaming" },
  { label: "Marketing", href: "#marketing" },
  { label: "Software", href: "#technology" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export const practices = {
  production: {
    id: "production",
    label: "Video & Content",
    summary: "Video, web series and digital content.",
    accent: "text-magenta",
    border: "hover:border-magenta",
    heading: "Stories made for every screen.",
    intro:
      "From the first draft to the final cut, we develop, shoot and finish video, web series and digital content for streaming and social platforms.",
    cta: "Discuss a production",
    subject: "Video and content enquiry",
    offers: [
      {
        name: "Video",
        detail: "Ad films, brand films, music videos, short films and promos.",
      },
      {
        name: "Web Series",
        detail: "Episodic shows developed and produced for OTT and digital platforms.",
      },
      {
        name: "Digital Content",
        detail: "Reels, shorts, YouTube videos and creator content made to publish on a schedule.",
      },
      {
        name: "Post-Production",
        detail: "Editing, colour, sound, music and graphics, including footage you bring.",
      },
    ],
  },
  streaming: {
    id: "streaming",
    label: "Web Portals & Streaming",
    summary: "Web portals, streaming and media platforms.",
    accent: "text-cyan",
    border: "hover:border-cyan",
    heading: "Content on air, on demand, everywhere.",
    intro:
      "We run web portals and media platforms, stream live and on demand, and get finished content onto the screens where audiences watch.",
    cta: "Talk about streaming",
    subject: "Web portal and streaming enquiry",
    offers: [
      {
        name: "Web Portals",
        detail: "Content and media portals with publishing, search and audience accounts.",
      },
      {
        name: "OTT Platforms",
        detail: "Catalogue, programming, publishing and day-to-day running of streaming platforms.",
      },
      {
        name: "Live Streaming",
        detail: "Multi-camera streams of shows, concerts, events and launches.",
      },
      {
        name: "Distribution",
        detail: "Video placed on OTT, YouTube and partner platforms, to each one's specification.",
      },
    ],
  },
  marketing: {
    id: "marketing",
    label: "Advertising & Marketing",
    summary: "Advertising, digital marketing and promotions.",
    accent: "text-violet",
    border: "hover:border-violet",
    heading: "Get the audience. Grow the brand.",
    intro:
      "We plan and run advertising and digital marketing for brands, releases and platforms, and measure what each campaign brings in.",
    cta: "Plan a campaign",
    subject: "Advertising and marketing enquiry",
    offers: [
      {
        name: "Advertising",
        detail: "Media planning and paid campaigns across search, social, video and display.",
      },
      {
        name: "Digital Marketing",
        detail: "Social media management, SEO, email and influencer campaigns.",
      },
      {
        name: "Promotions",
        detail: "Trailers, launch campaigns and publicity for releases and products.",
      },
      {
        name: "Analytics",
        detail: "Reach, engagement and conversion reporting, so spend follows results.",
      },
    ],
  },
  technology: {
    id: "technology",
    label: "Software Development",
    summary: "Software development and programming.",
    accent: "text-azure",
    border: "hover:border-azure",
    heading: "Software built for media.",
    intro:
      "We design, build and maintain websites, apps and custom software, including the players, portals and tools that media businesses run on.",
    cta: "Scope a build",
    subject: "Software development enquiry",
    offers: [
      {
        name: "Web Development",
        detail: "Websites, web apps and content management systems.",
      },
      {
        name: "Apps",
        detail: "Mobile and TV apps, including video players and subscriptions.",
      },
      {
        name: "Custom Software",
        detail: "Internal tools, dashboards, APIs and integrations built to your workflow.",
      },
      {
        name: "Maintenance",
        detail: "Hosting, updates, monitoring and support after launch.",
      },
    ],
  },
} as const;

export type BusinessIcon = "tv" | "clapper" | "code" | "broadcast" | "megaphone" | "license";

/** The firm's registered activities (NIC 2008 codes), in the order they are stated. */
export const businessLines: {
  nic: string;
  title: string;
  detail: string;
  icon: BusinessIcon;
  href: string;
  tone: string;
}[] = [
  {
    nic: "62011",
    title: "Software Development and Programming",
    detail: "Websites, apps, portals and custom software, built and maintained.",
    icon: "code",
    href: "#technology",
    tone: "from-[#2fdcff] to-[#4d7dff]",
  },
  {
    nic: "73100",
    title: "Advertising and Digital Marketing",
    detail: "Paid media, social, search and launch campaigns that bring an audience.",
    icon: "megaphone",
    href: "#marketing",
    tone: "from-[#a98bff] to-[#f07bff]",
  },
  {
    nic: "63122",
    title: "Web Portals, Streaming and Media Platforms",
    detail: "Portals, OTT platforms and live or on-demand streams, kept running.",
    icon: "broadcast",
    href: "#streaming",
    tone: "from-[#2fdcff] to-[#a24dff]",
  },
  {
    nic: "59112",
    title: "Video Creation, Web Series and Digital Content",
    detail: "Ad films, music videos, episodic shows and content for social and OTT.",
    icon: "clapper",
    href: "#production",
    tone: "from-[#f07bff] to-[#a24dff]",
  },
];

/** Poster tiles shown in the hero's "browse" row. */
export const heroRow: { title: string; tag: string; href: string; tone: string; icon: BusinessIcon }[] = [
  { title: "Video", tag: "Content", href: "#production", tone: "from-[#f07bff] via-[#8a3df0] to-[#1a0f4a]", icon: "clapper" },
  { title: "Web Series", tag: "Content", href: "#production", tone: "from-[#a24dff] via-[#4d2be0] to-[#0f0b2e]", icon: "tv" },
  { title: "Live Streaming", tag: "Streaming", href: "#streaming", tone: "from-[#e5234f] via-[#8a3df0] to-[#0f0b2e]", icon: "broadcast" },
  { title: "Web Portals", tag: "Platforms", href: "#streaming", tone: "from-[#2fdcff] via-[#4d7dff] to-[#0f0b2e]", icon: "tv" },
  { title: "Digital Marketing", tag: "Marketing", href: "#marketing", tone: "from-[#a98bff] via-[#a24dff] to-[#1a0f4a]", icon: "megaphone" },
  { title: "Apps & Software", tag: "Software", href: "#technology", tone: "from-[#4d7dff] via-[#2a1680] to-[#07051a]", icon: "code" },
];

export const allServices = [
  "Software Development",
  "Web Development",
  "Apps",
  "Advertising",
  "Digital Marketing",
  "Promotions",
  "Web Portals",
  "OTT Platforms",
  "Live Streaming",
  "Video",
  "Web Series",
  "Digital Content",
  "Post-Production",
];

export const facts = [
  { value: String(businessLines.length), label: "business lines" },
  { value: String(Object.keys(practices).length), label: "practices" },
  { value: "1", label: "team" },
];

export const scenarios = [
  {
    title: "You have a script or a show idea",
    detail: "You need it developed, shot and finished to a standard platforms will accept.",
    services: ["Web Series", "Video", "Post-Production"],
  },
  {
    title: "You need a portal, app or streaming platform",
    detail: "You want it designed, built and kept running, with content ready on launch day.",
    services: ["Software Development", "Web Portals", "OTT Platforms"],
  },
  {
    title: "Your brand or release needs an audience",
    detail: "The product, film or series is ready. Now people have to find it and watch it.",
    services: ["Advertising", "Digital Marketing", "Promotions"],
  },
  {
    title: "You have a live event or a show",
    detail: "You want it streamed live, then cut into content you can keep publishing.",
    services: ["Live Streaming", "Video", "Digital Content"],
  },
];

export const comparison = [
  {
    vendors: "The developer, the production house and the agency each need a separate brief.",
    studio: "You brief one team, once.",
  },
  {
    vendors: "Content is finished before anyone plans where it will stream.",
    studio: "The platform and distribution are planned before the first shot.",
  },
  {
    vendors: "Promotion starts after release, with whatever footage is left.",
    studio: "Trailers and ad creative are planned into the shoot.",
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
    title: "One project",
    detail: "A video, a series, a website or a campaign, with a clear start and finish.",
    examples: "Ad film, web series season, company website",
  },
  {
    title: "Ongoing work",
    detail: "Work that continues month to month, with the same team looking after it.",
    examples: "Portal and platform operations, social media, ad campaigns",
  },
  {
    title: "Full launch",
    detail: "Software, content and marketing planned together around one launch.",
    examples: "Streaming app, launch series and ad campaign",
  },
];

export const faqs = [
  {
    question: "What does Zenz World do?",
    answer:
      "Zenz World works in four areas: software development and programming; advertising and digital marketing; web portals, streaming and media platforms; and video creation, web series and digital content.",
  },
  {
    question: "Do I have to hire you for everything?",
    answer:
      "No. You can hire us for a single service, such as a website, a live stream or an ad campaign, and add others later if they make sense.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "It depends on the scope. Send us a brief and we'll come back with a quote, so you know the cost before any work begins.",
  },
  {
    question: "Can you build our website, app or streaming platform?",
    answer:
      "Yes. We design and develop websites, web portals, mobile and TV apps and custom software, and we can host and maintain them after launch.",
  },
  {
    question: "Can you work with footage we already have?",
    answer:
      "Yes. We edit and finish footage you bring, and we can publish it on your platforms and promote it.",
  },
  {
    question: "What should I include in my brief?",
    answer:
      "What you want to make, build or launch, who it's for, when you need it and anything you already have. A few lines is enough to start the conversation.",
  },
];
