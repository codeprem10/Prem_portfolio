"use client";

import { useState } from "react";
import Terminal from "./Terminal";
import { profile } from "@/lib/content";

type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string };

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        form.reset();
        setStatus({ kind: "sent", message: "Message sent. I usually reply within a day." });
      } else {
        setStatus({ kind: "error", message: json.error ?? `The message didn't send. Email me at ${profile.email}.` });
      }
    } catch {
      setStatus({ kind: "error", message: `The message didn't send. Check your connection, or email me at ${profile.email}.` });
    }
  }

  const field = "mt-2 w-full border rule bg-lilac px-4 py-3 text-ink placeholder:text-muted/60 focus:border-orange focus:outline-none";

  return (
    <section id="contact">
      <div className="mx-auto grid max-w-page gap-14 px-5 py-24 md:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="heading">Let's talk</h2>
          <p className="mt-5 max-w-[46ch] text-muted">
            For security research, a website project, or a job, send a message or reach me directly.
          </p>
          <ul className="mt-8 space-y-3 text-[1.05rem]">
            <li><a className="link-underline" href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a className="link-underline" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a className="link-underline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a className="link-underline" href={profile.blog} target="_blank" rel="noreferrer">Cyber Track blog</a></li>
          </ul>
          <div className="mt-12">
            <p className="note mb-3 text-lg">or, if you'd rather use a shell</p>
            <Terminal />
          </div>
        </div>

        <form onSubmit={submit} className="space-y-5 self-start border rule bg-paper/70 p-6 md:p-8" noValidate={false}>
          <div>
            <label htmlFor="name" className="text-sm font-medium">Your name</label>
            <input id="name" name="name" required maxLength={100} className={field} autoComplete="name" />
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <input id="email" name="email" type="email" required maxLength={200} className={field} autoComplete="email" />
          </div>
          <div>
            <label htmlFor="topic" className="text-sm font-medium">What's it about?</label>
            <select id="topic" name="topic" className={field} defaultValue="Website project">
              <option>Website project</option>
              <option>Security work</option>
              <option>Job opportunity</option>
              <option>Something else</option>
            </select>
          </div>
          <div>
            <label htmlFor="message" className="text-sm font-medium">Message</label>
            <textarea id="message" name="message" required minLength={10} maxLength={4000} rows={5} className={field} />
          </div>
          {/* Honeypot for bots: hidden from people and screen readers */}
          <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <button type="submit" className="btn btn-primary w-full justify-center" disabled={status.kind === "sending"}>
            {status.kind === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" className={status.kind === "error" ? "text-orange" : "text-muted"}>
            {status.message}
          </p>
        </form>
      </div>
    </section>
  );
}
