"use client";

import { useState, type FormEvent } from "react";
import { allServices, CONTACT_EMAIL, mailto } from "@/content/site";

const fieldClass =
  "mt-2 w-full rounded-lg border border-line bg-night/70 px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-cyan focus:outline-none";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const company = String(data.get("company")).trim();
    const services = data.getAll("services").map(String);
    const message = String(data.get("message")).trim();

    const body = [
      `Name: ${name}`,
      company && `Company: ${company}`,
      services.length > 0 && `Interested in: ${services.join(", ")}`,
      "",
      message,
    ]
      .filter((line) => line !== false && line !== null)
      .join("\r\n");

    window.location.href = mailto(`Project enquiry from ${name}`, body);
    setSent(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-line bg-night-raised/90 p-5 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Your name
          <input name="name" required autoComplete="name" className={`${fieldClass} font-normal`} />
        </label>
        <label className="block text-sm font-semibold">
          Company <span className="font-normal text-muted">(optional)</span>
          <input name="company" autoComplete="organization" className={`${fieldClass} font-normal`} />
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold">
          What do you need? <span className="font-normal text-muted">(optional)</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {allServices.map((service) => (
            <label
              key={service}
              className="cursor-pointer rounded-full border border-line px-3.5 py-2 text-sm text-muted transition-colors hover:text-ink has-checked:border-cyan has-checked:bg-cyan has-checked:font-semibold has-checked:text-night has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-cyan"
            >
              <input type="checkbox" name="services" value={service} className="sr-only" />
              {service}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-6 block text-sm font-semibold">
        Tell us about the project
        <textarea
          name="message"
          required
          rows={4}
          placeholder="What you want to make or release, who it's for and when you need it."
          className={`${fieldClass} resize-y font-normal`}
        />
      </label>

      <button
        type="submit"
        className="brand-gradient mt-6 w-full rounded-full px-7 py-3.5 font-semibold text-night transition-[filter] hover:brightness-110 sm:w-auto"
      >
        Continue in email
      </button>

      <p aria-live="polite" className="mt-4 text-sm leading-relaxed text-muted">
        {sent
          ? `Your email app should now be open with your brief filled in. If it isn't, write to us at ${CONTACT_EMAIL}.`
          : "This opens your email app with your brief filled in, ready to send."}
      </p>
    </form>
  );
}
