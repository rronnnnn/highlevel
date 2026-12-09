"use client";

import { useState, type FormEvent } from "react";
import Reveal from "@/components/Reveal";
import { useDict } from "@/components/DictProvider";

type Status = "idle" | "loading" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const { contact } = useDict();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = contact.errors.nameRequired;
    if (!email.trim()) next.email = contact.errors.emailRequired;
    else if (!EMAIL_RE.test(email.trim())) next.email = contact.errors.emailInvalid;
    if (!message.trim()) next.message = contact.errors.messageRequired;
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
    if (!endpoint) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) throw new Error("Submission failed");

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setErrors({});
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="relative w-full border-t border-hairline bg-background px-6 py-24 md:py-32"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <Reveal y={24}>
          <h2 className="display-heavy text-[10vw] leading-none text-foreground sm:text-6xl md:text-7xl">
            {contact.heading}
          </h2>
        </Reveal>

        {status === "success" ? (
          <p className="mt-14 text-lg text-foreground-dim/90">
            {contact.successMessage}
          </p>
        ) : (
          <form
            onSubmit={onSubmit}
            noValidate
            className="mt-14 flex w-full flex-col gap-6 text-left"
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="meta-label">
                {contact.labels.name}
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-b border-hairline bg-transparent py-3 text-foreground outline-none transition-colors focus:border-foreground"
                autoComplete="name"
              />
              {errors.name && (
                <span className="text-xs text-foreground-dim/70">{errors.name}</span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="meta-label">
                {contact.labels.email}
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-b border-hairline bg-transparent py-3 text-foreground outline-none transition-colors focus:border-foreground"
                autoComplete="email"
              />
              {errors.email && (
                <span className="text-xs text-foreground-dim/70">{errors.email}</span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="meta-label">
                {contact.labels.message}
              </label>
              <textarea
                id="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="resize-none border-b border-hairline bg-transparent py-3 text-foreground outline-none transition-colors focus:border-foreground"
              />
              {errors.message && (
                <span className="text-xs text-foreground-dim/70">
                  {errors.message}
                </span>
              )}
            </div>

            {status === "error" && (
              <p className="text-sm text-foreground-dim/80">
                {contact.sendError}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-4 self-center rounded-full border border-foreground px-8 py-4 text-sm font-medium uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-foreground hover:text-background disabled:opacity-50"
            >
              {status === "loading" ? contact.sending : contact.send}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
