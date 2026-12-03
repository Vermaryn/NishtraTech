"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { Arrow, Label } from "@/components/Brand";
import { button, focus } from "@/lib/styles";

const contactFields = [
  ["Name", "name", "text"],
  ["Email", "email", "email"],
  ["Company", "company", "text"],
] as const;

const projectOptions = [
  [
    "Project type",
    "type",
    [
      "Business website",
      "E-commerce",
      "React / Next.js",
      "Website redesign",
      "AI-powered feature",
      "Something else",
    ],
  ],
  [
    "Budget range",
    "budget",
    ["Under $2,000", "$2,000–$5,000", "$5,000–$10,000", "$10,000+", "Let’s discuss"],
  ],
] as const;

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setPending(true);
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      const result: { error?: string } = await response.json();

      if (!response.ok) {
        setStatus(result.error || "We could not deliver your enquiry. Please email the studio.");
        return;
      }

      form.reset();
      setStatus("Thanks — your enquiry has been sent. We’ll be in touch soon.");
    } catch {
      setStatus("We could not deliver your enquiry. Please email hello@nishtratech.com.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="py-16 md:py-24">
      <Label>Let’s make something meaningful</Label>
      <h1 className="mt-7 max-w-4xl text-6xl leading-none tracking-[-0.055em] md:text-8xl">
        Good things start
        <br />
        with a <span className="font-serif italic text-accent">conversation.</span>
      </h1>
      <div className="mt-16 grid gap-14 md:grid-cols-12">
        <aside className="md:col-span-4">
          <p className="max-w-xs leading-7 text-stone-300">
            Tell us what you’re working on. A rough idea is a perfectly good place to start.
          </p>
          <a
            href="mailto:hello@nishtratech.com"
            className={`mt-6 inline-flex min-h-11 items-center border-b border-line ${focus}`}
          >
            hello@nishtratech.com ↗
          </a>
          <p className="mt-9 font-mono text-xs uppercase tracking-wider text-accent">
            ● Available for select projects
          </p>
        </aside>
        <form onSubmit={submit} className="grid gap-7 sm:grid-cols-2 md:col-span-8">
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[10000px]"
          />
          {contactFields.map(([label, name, type]) => (
            <label key={name} className={`${name === "company" ? "sm:col-span-2" : ""} text-sm`}>
              {label}
              {name !== "company" ? " *" : " (optional)"}
              <input
                name={name}
                type={type}
                required={name !== "company"}
                maxLength={150}
                className={`mt-3 min-h-12 w-full border-b border-stone-500 bg-transparent p-2 ${focus}`}
              />
            </label>
          ))}
          {projectOptions.map(([label, name, options]) => (
            <label key={name} className="text-sm">
              {label} *
              <select
                name={name}
                required
                defaultValue=""
                className={`mt-3 min-h-12 w-full border-b border-stone-500 bg-ink p-2 ${focus}`}
              >
                <option value="" disabled>
                  Select an option
                </option>
                {options.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          ))}
          <label className="text-sm sm:col-span-2">
            Project details *
            <textarea
              name="details"
              required
              minLength={20}
              maxLength={5000}
              rows={4}
              className={`mt-3 w-full border-b border-stone-500 bg-transparent p-2 ${focus}`}
            />
            <span className="mt-2 block text-xs text-stone-300">
              At least 20 characters. What would you like to build?
            </span>
          </label>
          <div className="sm:col-span-2">
            <p className="mb-5 text-sm leading-6 text-stone-300">
              Enquiry details are sent to the studio via Resend. Please don’t include sensitive
              information.{" "}
              <Link className="underline" href="/privacy">
                Privacy details
              </Link>
              .
            </p>
            <button className={button} type="submit" disabled={pending}>
              {pending ? "Sending…" : "Send Project Enquiry"} <Arrow />
            </button>
            <p
              role="status"
              aria-live="polite"
              className="mt-5 max-w-lg text-sm leading-7 text-accent"
            >
              {status}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
