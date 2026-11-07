import Image from "next/image";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact-form";
import { SiteHeader } from "@/components/site-header";
import { AdsVisual, LoopDiagram, SoftwareVisual, VideoVisual } from "@/components/visuals";
import {
  allServices,
  comparison,
  CONTACT_EMAIL,
  engagements,
  facts,
  faqs,
  mailto,
  navLinks,
  practices,
  processSteps,
  scenarios,
} from "@/content/site";

const container = "mx-auto max-w-7xl px-5 sm:px-8";
const heroLines = [
  { text: "Build it.", href: "#software", accent: "hover:text-cyan" },
  { text: "Run the ads.", href: "#ads", accent: "hover:text-violet" },
  { text: "Roll camera.", href: "#video", accent: "hover:text-magenta" },
];
const practiceList = [practices.software, practices.ads, practices.video];

function SectionIntro({
  eyebrow,
  title,
  id,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  id: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold opacity-70">{eyebrow}</p>
      <h2 id={id} className="display mt-4 text-[clamp(1.9rem,4vw,3.25rem)] leading-[1.03] text-balance">
        {title}
      </h2>
      {children && <p className="mt-5 max-w-2xl text-lg leading-relaxed opacity-75">{children}</p>}
    </div>
  );
}

function Practice({
  practice,
  background,
  flip,
  children,
}: {
  practice: (typeof practiceList)[number];
  background?: string;
  flip?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={practice.id}
      aria-labelledby={`${practice.id}-title`}
      className={`border-t border-line ${background ?? ""}`}
    >
      <div className={`${container} reveal grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28`}>
        <div className={flip ? "lg:order-2" : ""}>
          <p className={`text-sm font-semibold ${practice.accent}`}>{practice.label}</p>
          <h2
            id={`${practice.id}-title`}
            className="display mt-4 text-[clamp(1.9rem,4vw,3.25rem)] leading-[1.03] text-balance"
          >
            {practice.heading}
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">{practice.intro}</p>
          <ul className="mt-8">
            {practice.offers.map((offer) => (
              <li
                key={offer.name}
                className="grid gap-1 border-t border-line py-4 last:border-b sm:grid-cols-[9rem_1fr] sm:gap-4"
              >
                <h3 className="font-semibold">{offer.name}</h3>
                <p className="leading-relaxed text-muted">{offer.detail}</p>
              </li>
            ))}
          </ul>
          <a
            href={mailto(practice.subject)}
            className={`mt-7 inline-block font-semibold underline decoration-current/40 underline-offset-8 transition-[text-decoration-color] hover:decoration-current ${practice.accent}`}
          >
            {practice.cta}
          </a>
        </div>
        <div className={flip ? "lg:order-1" : ""}>{children}</div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="hero-glow absolute inset-0" aria-hidden />
          <div className={`${container} relative flex min-h-[calc(100svh-7.5rem)] flex-col justify-center py-14 lg:py-16`}>
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h1 className="display text-[clamp(2.2rem,10.6vw,6.5rem)] lg:text-[clamp(2.6rem,8vw,6.5rem)]">
                  {heroLines.map((line, i) => (
                    <a
                      key={line.href}
                      href={line.href}
                      style={{ "--i": i } as React.CSSProperties}
                      className={`rise block w-fit transition-colors ${line.accent}`}
                    >
                      {line.text}
                    </a>
                  ))}
                </h1>
                <p
                  style={{ "--i": 3 } as React.CSSProperties}
                  className="rise mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
                >
                  Zenz World is one studio for software development, Meta and
                  Google Ads, and video production, streaming and editing.
                </p>
                <div
                  style={{ "--i": 4 } as React.CSSProperties}
                  className="rise mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"
                >
                  <a
                    href="#contact"
                    className="brand-gradient rounded-full px-7 py-3.5 font-semibold text-night transition-[filter] hover:brightness-110"
                  >
                    Start a project
                  </a>
                  <a
                    href="#services"
                    className="font-medium underline decoration-line underline-offset-8 transition-colors hover:decoration-ink"
                  >
                    See what we do
                  </a>
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-xs lg:col-span-4 lg:max-w-none" aria-hidden>
                <svg
                  viewBox="0 0 400 400"
                  className="orbit absolute inset-0 m-auto w-full overflow-visible opacity-40"
                  fill="none"
                >
                  <circle cx="200" cy="200" r="198" stroke="#a98bff" strokeWidth="1" strokeDasharray="2 9" />
                  <circle cx="200" cy="2" r="4" fill="#f07bff" />
                  <circle cx="2" cy="200" r="3" fill="#2fdcff" />
                </svg>
                <div className="flex aspect-square items-center justify-center">
                  <Image
                    src="/zenz-mark.png"
                    alt=""
                    width={864}
                    height={575}
                    sizes="(min-width: 1024px) 32vw, 320px"
                    className="drift w-[86%]"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services ticker */}
        <div className="overflow-hidden border-y border-line bg-night-raised py-4" aria-hidden>
          <div className="ticker flex w-max">
            {[0, 1, 2, 3].map((group) => (
              <div key={group} className="flex shrink-0">
                {allServices.map((service) => (
                  <span key={service} className="display flex items-center text-sm whitespace-nowrap">
                    {service}
                    <span className="brand-gradient mx-7 size-1.5 rotate-45" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Overview */}
        <section id="services" aria-labelledby="services-title" className={`${container} reveal py-20 lg:py-28`}>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
            <SectionIntro eyebrow="What we do" id="services-title" title="Three practices. One team." />
            <dl className="flex gap-10">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted">{fact.label}</dt>
                  <dd className="display text-4xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {practiceList.map((practice) => (
              <a
                key={practice.id}
                href={`#${practice.id}`}
                className={`group flex flex-col md:min-h-64 rounded-2xl border border-line bg-night-raised p-6 transition-colors ${practice.border}`}
              >
                <p className={`display text-2xl leading-tight ${practice.accent}`}>{practice.label}</p>
                <p className="mt-3 leading-relaxed text-muted">{practice.summary}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                  {practice.offers.map((offer) => (
                    <li key={offer.name} className="rounded-full border border-line px-3 py-1 text-sm">
                      {offer.name}
                    </li>
                  ))}
                </ul>
              </a>
            ))}
          </div>
        </section>

        <Practice practice={practices.software}>
          <SoftwareVisual />
        </Practice>
        <Practice practice={practices.ads} background="bg-night-raised" flip>
          <AdsVisual />
        </Practice>
        <Practice practice={practices.video}>
          <VideoVisual />
        </Practice>

        {/* Scenarios */}
        <section aria-labelledby="scenarios-title" className="border-t border-line">
          <div className={`${container} reveal py-20 lg:py-28`}>
            <SectionIntro eyebrow="Where we come in" id="scenarios-title" title="Start with the problem. We'll match the services." />
            <ul className="mt-12 grid gap-x-12 md:grid-cols-2">
              {scenarios.map((scenario) => (
                <li key={scenario.title} className="border-t border-line py-7">
                  <h3 className="display text-xl leading-tight sm:text-2xl">{scenario.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{scenario.detail}</p>
                  <p className="mt-4 text-sm font-semibold text-cyan">{scenario.services.join(" + ")}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Why one studio */}
        <section aria-labelledby="together-title" className="bg-night-raised">
          <div className="brand-gradient h-px" aria-hidden />
          <div className={`${container} reveal grid items-center gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28`}>
            <div>
              <SectionIntro eyebrow="Why one studio" id="together-title" title="Each part makes the next one better.">
                The video becomes the ad. The ad brings people to the site. The
                site shows what worked, and that shapes the next video.
              </SectionIntro>
              <table className="mt-10 w-full border-collapse text-left text-sm leading-relaxed sm:text-base">
                <thead>
                  <tr>
                    <th scope="col" className="w-1/2 pr-5 pb-3 font-semibold text-muted">Separate vendors</th>
                    <th scope="col" className="w-1/2 pb-3 font-semibold text-cyan">Zenz World</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.studio} className="border-t border-line align-top">
                      <td className="py-4 pr-5 text-muted">{row.vendors}</td>
                      <td className="py-4 font-medium">{row.studio}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <LoopDiagram />
          </div>
        </section>

        {/* Process */}
        <section id="process" aria-labelledby="process-title" className="bg-paper text-night">
          <div className={`${container} reveal py-20 lg:py-28`}>
            <SectionIntro eyebrow="How we work" id="process-title" title="Four steps, from brief to results." />
            <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {processSteps.map((step, index) => (
                <li key={step.title} className="border-t-2 border-night pt-5">
                  <span className="display text-5xl text-[#5b2be0]">{index + 1}</span>
                  <h3 className="display mt-6 text-xl leading-tight">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-graphite">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Ways to work */}
        <section aria-labelledby="engage-title">
          <div className={`${container} reveal py-20 lg:py-28`}>
            <SectionIntro eyebrow="Ways to work with us" id="engage-title" title="Hire us for a project, a month or a launch." />
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {engagements.map((item) => (
                <article key={item.title} className="flex flex-col rounded-2xl border border-line p-6 sm:p-7">
                  <h3 className="display text-2xl leading-tight">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{item.detail}</p>
                  <div className="mt-auto pt-6">
                    <p className="border-t border-line pt-4 text-sm leading-relaxed">
                      <span className="block font-semibold text-muted">For example</span>
                      {item.examples}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="border-t border-line">
          <div className={`${container} reveal grid gap-10 py-20 lg:grid-cols-12 lg:py-28`}>
            <div className="lg:col-span-4">
              <SectionIntro eyebrow="FAQ" id="faq-title" title="Common questions." />
            </div>
            <div className="lg:col-span-8">
              {faqs.map((faq, index) => (
                <details key={faq.question} name="faq" open={index === 0} className="group border-t border-line last:border-b">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span aria-hidden className="shrink-0 text-2xl leading-none font-normal text-cyan transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 leading-relaxed text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line">
          <div className="hero-glow absolute inset-0" aria-hidden />
          <div className={`${container} reveal relative grid gap-12 py-20 lg:grid-cols-12 lg:gap-8 lg:py-28`}>
            <div className="lg:col-span-5">
              <h2 id="contact-title" className="display text-[clamp(2.3rem,4.4vw,3.5rem)] text-balance">
                What are you working on?
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                Tell us what you need and when you need it. We&rsquo;ll come
                back with next steps.
              </p>
              <p className="mt-8 text-sm text-muted">Prefer to write directly?</p>
              <a
                href={mailto("New project enquiry")}
                className="mt-1 inline-block text-lg font-semibold break-all underline decoration-line underline-offset-8 transition-colors hover:decoration-ink"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-night-raised">
        <div className={`${container} grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12`}>
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <Image src="/zenz-mark.png" alt="" width={42} height={28} className="h-7 w-auto" />
              <span className="display text-base tracking-tight">Zenz World</span>
            </div>
            <p className="mt-4 max-w-xs leading-relaxed text-muted">
              One studio for software, ads and video.
            </p>
          </div>
          {practiceList.map((practice) => (
            <div key={practice.id} className="lg:col-span-2">
              <h2 className={`text-sm font-semibold ${practice.accent}`}>
                <a href={`#${practice.id}`}>{practice.label}</a>
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {practice.offers.map((offer) => (
                  <li key={offer.name}>{offer.name}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold">Company</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {navLinks.slice(3).map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-ink">{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#contact" className="transition-colors hover:text-ink">Contact</a>
              </li>
            </ul>
          </div>
        </div>
        <div className={container}>
          <p className="border-t border-line py-6 text-sm text-muted">© Zenz World</p>
        </div>
      </footer>
    </>
  );
}
