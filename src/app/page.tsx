import Image from "next/image";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact-form";
import { ServiceIcon } from "@/components/icons";
import { SiteHeader } from "@/components/site-header";
import { LoopDiagram, MarketingVisual, ProductionVisual, StreamingVisual, TechVisual } from "@/components/visuals";
import {
  allServices,
  businessLines,
  comparison,
  CONTACT_EMAIL,
  engagements,
  facts,
  faqs,
  heroRow,
  mailto,
  navLinks,
  practices,
  processSteps,
  scenarios,
  TAGLINE,
} from "@/content/site";

const container = "mx-auto max-w-7xl px-5 sm:px-8";
const rise = (i: number) => ({ "--i": i }) as React.CSSProperties;
const practiceList = [practices.production, practices.streaming, practices.marketing, practices.technology];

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
        {/* Hero: styled like a streaming app's featured banner */}
        <section aria-labelledby="hero-title" className="hero-stage relative overflow-hidden">
          <div aria-hidden className="absolute inset-y-0 right-0 flex w-full items-center justify-center lg:w-[64%]">
            <div className="scanlines absolute inset-0" />
            <div className="relative w-[78%] max-w-[34rem] translate-y-[-12%] opacity-35 lg:translate-y-[-8%] lg:opacity-100">
              <svg viewBox="0 0 400 400" className="orbit absolute inset-0 m-auto w-full overflow-visible opacity-50" fill="none">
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
                  sizes="(min-width: 1024px) 36vw, 70vw"
                  className="drift w-[88%] drop-shadow-[0_0_60px_rgba(162,77,255,0.45)]"
                  priority
                />
              </div>
            </div>
          </div>
          <div className="hero-fade absolute inset-0" aria-hidden />

          <div className={`${container} relative flex min-h-[calc(100svh-4rem)] flex-col justify-end pt-16 pb-8 lg:pt-20`}>
            <div className="max-w-3xl">
              <p style={rise(0)} className="rise flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-bold tracking-[0.2em] uppercase">
                <span className="gradient-text hidden sm:inline">Zenz World</span>
                <span className="hidden text-muted sm:inline">·</span>
                <span className="text-ink/80">{TAGLINE}</span>
              </p>
              <h1
                id="hero-title"
                style={rise(1)}
                className="rise display mt-5 text-[clamp(2.6rem,8.5vw,5.75rem)]"
              >
                Stories made
                <span className="gradient-text block pb-2">to stream.</span>
              </h1>
              <div style={rise(2)} className="rise mt-6 flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="flex items-center gap-1.5 rounded bg-[#e5234f] px-2 py-1 font-bold tracking-wide text-white">
                  <span className="live-dot size-1.5 rounded-full bg-white" />
                  LIVE
                </span>
                <span className="rounded border border-ink/30 px-2 py-0.5 tracking-wide">OTT</span>
                <span className="rounded border border-ink/30 px-2 py-0.5 tracking-wide">ON DEMAND</span>
                <span className="ml-1 text-muted">Video · Web Series · Streaming · Software</span>
              </div>
              <p style={rise(3)} className="rise mt-6 max-w-xl text-lg leading-relaxed text-ink/80 sm:text-xl">
                We create video, web series and digital content, run web
                portals and streaming platforms, build the software behind
                them and market it all to the right audience.
              </p>
              <div style={rise(4)} className="rise mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="flex items-center gap-2.5 rounded-md bg-ink px-6 py-3.5 font-bold text-night transition-colors hover:bg-ink/85"
                >
                  <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
                    <path d="M7 4.5v15l12.5-7.5z" />
                  </svg>
                  Start a project
                </a>
                <a
                  href="#services"
                  className="flex items-center gap-2.5 rounded-md bg-ink/15 px-6 py-3.5 font-bold backdrop-blur transition-colors hover:bg-ink/25"
                >
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Explore services
                </a>
              </div>
            </div>

            <nav aria-label="Browse services" style={rise(5)} className="rise mt-12 lg:mt-14">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-base font-semibold">Browse by service</h2>
                <a href="#services" className="text-sm text-muted transition-colors hover:text-ink">
                  See all
                </a>
              </div>
              <ul className="no-scrollbar -mx-5 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0">
                {heroRow.map((tile) => (
                  <li key={tile.title} className="w-52 shrink-0 snap-start lg:w-auto">
                    <a
                      href={tile.href}
                      className={`group relative flex aspect-video flex-col justify-between overflow-hidden rounded-lg bg-gradient-to-br p-3 ring-1 ring-line transition duration-300 hover:z-10 hover:scale-[1.05] hover:ring-ink/60 ${tile.tone}`}
                    >
                      <span className="flex items-center justify-between">
                        <ServiceIcon name={tile.icon} className="size-5 text-ink" />
                        <span className="rounded bg-night/50 px-1.5 py-0.5 text-[0.6rem] font-bold tracking-wide text-ink/90 uppercase">
                          {tile.tag}
                        </span>
                      </span>
                      <span className="display text-base leading-tight text-ink drop-shadow">{tile.title}</span>
                      <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-ink/20">
                        <span className="block h-full w-0 bg-ink transition-[width] duration-500 group-hover:w-full" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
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
            <SectionIntro eyebrow="Nature of business" id="services-title" title={TAGLINE}>
              The firm is engaged in the following registered business
              activities:
            </SectionIntro>
            <dl className="flex gap-10">
              {facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted">{fact.label}</dt>
                  <dd className="display text-4xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {businessLines.map((line, index) => (
              <li key={line.title}>
                <a
                  href={line.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-night-raised p-6 transition duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-2xl hover:shadow-black/50 sm:p-7"
                >
                  <span
                    aria-hidden
                    className={`absolute -top-20 -right-20 size-48 rounded-full bg-gradient-to-br opacity-20 blur-3xl transition-opacity duration-300 group-hover:opacity-45 ${line.tone}`}
                  />
                  <span className="relative flex items-start justify-between">
                    <span className={`flex size-12 items-center justify-center rounded-xl bg-gradient-to-br text-night shadow-lg shadow-black/30 ${line.tone}`}>
                      <ServiceIcon name={line.icon} />
                    </span>
                    <span className="font-mono text-sm text-muted">{String(index + 1).padStart(2, "0")}</span>
                  </span>
                  <h3 className="relative mt-8 text-lg leading-snug font-semibold text-balance sm:text-xl">{line.title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted sm:text-base">{line.detail}</p>
                  <span className="relative mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-cyan">
                    Explore
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <Practice practice={practices.production}>
          <ProductionVisual />
        </Practice>
        <Practice practice={practices.streaming} background="bg-night-raised" flip>
          <StreamingVisual />
        </Practice>
        <Practice practice={practices.marketing}>
          <MarketingVisual />
        </Practice>
        <Practice practice={practices.technology} background="bg-night-raised" flip>
          <TechVisual />
        </Practice>

        {/* Scenarios */}
        <section aria-labelledby="scenarios-title" className="border-t border-line">
          <div className={`${container} reveal py-20 lg:py-28`}>
            <SectionIntro eyebrow="Where we come in" id="scenarios-title" title="Start with where you are. We'll match the services." />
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
              <SectionIntro eyebrow="Why one company" id="together-title" title="Build it, make it and market it with one team.">
                The content feeds the platform. The platform needs an
                audience. What the audience watches shapes the next production.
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
            <SectionIntro eyebrow="How we work" id="process-title" title="Four steps, from idea to audience." />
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
            <SectionIntro eyebrow="Ways to work with us" id="engage-title" title="Hire us for a project, a retainer or a full launch." />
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
                What are you making?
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
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <Image src="/zenz-mark.png" alt="" width={42} height={28} className="h-7 w-auto" />
              <span className="display text-base tracking-tight">Zenz World</span>
            </div>
            <p className="mt-4 max-w-xs leading-relaxed text-muted">
              {TAGLINE}: software, platforms, marketing and content.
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
              {navLinks.slice(4).map((link) => (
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
          <p className="border-t border-line py-6 text-sm text-muted">© Zenz World · {TAGLINE}</p>
        </div>
      </footer>
    </>
  );
}
