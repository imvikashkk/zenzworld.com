export const CONTACT_EMAIL = "hello@zenzworld.com";

export function mailto(subject: string, body?: string) {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${CONTACT_EMAIL}?${params.join("&")}`;
}

export const navLinks = [
  { label: "Software", href: "#software" },
  { label: "Ads", href: "#ads" },
  { label: "Video", href: "#video" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export const practices = {
  software: {
    id: "software",
    label: "Software Development",
    summary: "Websites, mobile apps and custom software.",
    accent: "text-cyan",
    border: "hover:border-cyan",
    heading: "Software built around your business.",
    intro:
      "From a first website to the system your team runs on every day, we design it, build it and keep it working.",
    cta: "Start a software project",
    subject: "Software project enquiry",
    offers: [
      {
        name: "Web",
        detail: "Company sites, online stores and web applications.",
      },
      {
        name: "Mobile",
        detail: "Apps your customers and staff can carry in their pocket.",
      },
      {
        name: "Software",
        detail: "Custom tools, dashboards and integrations for how you work.",
      },
    ],
  },
  ads: {
    id: "ads",
    label: "Ads",
    summary: "Paid campaigns on Meta and Google.",
    accent: "text-violet",
    border: "hover:border-violet",
    heading: "Ad budgets that have to earn their keep.",
    intro:
      "We plan, launch and manage paid campaigns, then keep adjusting them based on what the results show.",
    cta: "Talk about your ads",
    subject: "Ads enquiry",
    offers: [
      {
        name: "Meta Ads",
        detail: "Campaigns on Facebook and Instagram, where people scroll.",
      },
      {
        name: "Google Ads",
        detail: "Campaigns on Search and YouTube, where people go looking.",
      },
    ],
  },
  video: {
    id: "video",
    label: "Video House",
    summary: "Video production, live streaming and editing.",
    accent: "text-magenta",
    border: "hover:border-magenta",
    heading: "First shot, final cut and live on air.",
    intro:
      "Our video house covers the whole job, whether you need a film made, an event broadcast or footage finished.",
    cta: "Plan a video",
    subject: "Video enquiry",
    offers: [
      {
        name: "Production",
        detail: "Brand films, ad films and product videos, planned and shot.",
      },
      {
        name: "Streaming",
        detail: "Live broadcasts of your events, launches and shows.",
      },
      {
        name: "Editing",
        detail: "Cut, colour, sound and graphics, including footage you bring.",
      },
    ],
  },
} as const;

export const allServices = [
  "Web",
  "Mobile",
  "Software",
  "Meta Ads",
  "Google Ads",
  "Production",
  "Streaming",
  "Editing",
];

export const facts = [
  { value: "3", label: "practices" },
  { value: String(allServices.length), label: "services" },
  { value: "1", label: "team" },
];

export const scenarios = [
  {
    title: "You're launching something new",
    detail: "You need the site, the launch film and the first campaigns ready together.",
    services: ["Web", "Production", "Meta Ads"],
  },
  {
    title: "You need more enquiries",
    detail: "People aren't finding you, or they arrive and leave without getting in touch.",
    services: ["Google Ads", "Meta Ads", "Web"],
  },
  {
    title: "Your work runs on spreadsheets",
    detail: "Your team has outgrown manual tracking and needs a tool built for the job.",
    services: ["Software", "Mobile"],
  },
  {
    title: "You have an event coming up",
    detail: "You want it streamed live, then cut into videos you can keep using afterwards.",
    services: ["Streaming", "Production", "Editing"],
  },
];

export const comparison = [
  {
    vendors: "You explain the project to three different teams.",
    studio: "You explain it once.",
  },
  {
    vendors: "When something slips, each vendor points to another.",
    studio: "One team answers for the whole job.",
  },
  {
    vendors: "Videos get made without seeing how the ads performed.",
    studio: "Ad results shape the next video.",
  },
];

export const processSteps = [
  {
    title: "Brief",
    detail: "You tell us the goal, the deadline and what already exists.",
  },
  {
    title: "Plan",
    detail: "We come back with scope, timeline and cost, so you can decide before work begins.",
  },
  {
    title: "Make",
    detail: "We build, shoot and set up campaigns, sharing the work with you for review.",
  },
  {
    title: "Launch and improve",
    detail: "It goes live, then the results tell us what to change next.",
  },
];

export const engagements = [
  {
    title: "One project",
    detail: "A website, an app or a film, with a clear start and finish.",
    examples: "Company website, mobile app, brand film",
  },
  {
    title: "Monthly support",
    detail: "Work that continues month to month, with the same team looking after it.",
    examples: "Ad management, regular editing, software upkeep",
  },
  {
    title: "Full launch",
    detail: "Product, video and ads planned together around a single launch.",
    examples: "Site, launch film and campaigns",
  },
];

export const faqs = [
  {
    question: "Do I have to hire you for all three services?",
    answer:
      "No. You can hire us for a single service, such as just a website or just video editing, and add others later if they make sense.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "It depends on the scope. Send us a brief and we'll come back with a quote, so you know the cost before any work begins.",
  },
  {
    question: "How long will it take?",
    answer:
      "That also depends on the scope. If you have a fixed date, such as a launch or an event, tell us in your brief and we'll say whether it's realistic.",
  },
  {
    question: "Can you edit footage we've already shot?",
    answer: "Yes. Our editing service covers footage you bring as well as footage we shoot.",
  },
  {
    question: "Can you take over an existing website or ad account?",
    answer:
      "Yes. We'll review what you have first, then tell you what's worth keeping and what we'd change.",
  },
  {
    question: "What should I include in my brief?",
    answer:
      "What you want to achieve, when you need it and anything you already have. A few lines is enough to start the conversation.",
  },
];
