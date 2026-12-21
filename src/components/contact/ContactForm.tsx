"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { contactTopics, type ContactTopic } from "@/data/services";
import { site } from "@/data/site";

const topics = contactTopics;

/** A prompt per topic, so people tell us what we need on the first message. */
const prompts: Record<ContactTopic, string> = {
  "Developer growth package": "Tell us about your product, who you want to reach, and what a great year with developers looks like for you…",
  "Host a hackathon": "What would builders make with your product? Online or in person, rough dates and audience size…",
  "Content and video": "Podcasts, YouTube sessions or shorts? Tell us about the product and the story you want told…",
  "Technical blogs": "What should we write about, who is the reader, and where should it be published?",
  "Developer marketing": "GitHub, Reddit, SEO and GEO or a launch campaign? Share your repo or product link and your goal…",
  "Developer feedback": "Which part of your product do you want developers to test, and who is your target user?",
  "Hiring challenge": "Which roles are you hiring for, how many, and what should candidates be able to build?",
  "Speaker session": "Who would speak, on what topic, and would you prefer a meetup, hackathon or online session?",
  Support: "What do you need help with? Include the event name and the email you registered with, if it's about an event…",
  "Just saying hi": "Hi Geek Room! …",
};
export default function ContactForm() {
  const [topic, setTopic] = useState<ContactTopic>(topics[0]);
  const [draftOpened, setDraftOpened] = useState(false);

  // Service pages link here with ?topic=…, so the right chip is already selected.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("topic");
    const match = topics.find((item) => item === requested);
    if (match) setTopic(match);
  }, []);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const organisation = String(data.get("org") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `${topic}: enquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      organisation ? `Organisation: ${organisation}` : null,
      "",
      message,
    ].filter((line) => line !== null).join("\r\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraftOpened(true);
  }

  const field =
    "w-full rounded-2xl border border-line-strong bg-ink px-4 py-3.5 text-paper outline-none transition-colors placeholder:text-subtle focus:border-orange";

  return (
    <form onSubmit={onSubmit} className="relative overflow-hidden rounded-[1.75rem] bg-ink-2 p-6 md:p-9">
      <fieldset>
        <legend className="label">I&apos;m reaching out about</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {topics.map((item) => (
            <label
              key={item}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-orange ${
                topic === item
                  ? "border-orange bg-orange text-ink"
                  : "border-line-strong text-muted hover:border-paper hover:text-paper"
              }`}
            >
              <input
                type="radio"
                name="topic"
                value={item}
                checked={topic === item}
                onChange={() => setTopic(item)}
                className="sr-only"
              />
              {item}
            </label>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="label">Name</span>
            <input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={`${field} mt-2`} />
          </label>
          <label className="block">
            <span className="label">Email</span>
            <input
              name="email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              placeholder="you@company.com"
              className={`${field} mt-2`}
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="label">Organisation (optional)</span>
            <input
              name="org"
              maxLength={150}
              autoComplete="organization"
              placeholder="Company, startup or community"
              className={`${field} mt-2`}
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="label">Message</span>
            <textarea
              name="message"
              required
              maxLength={5000}
              rows={5}
              placeholder={prompts[topic]}
              className={`${field} mt-2 resize-none`}
            />
          </label>
        </div>
      </fieldset>

      <button
        type="submit"
        className="btn-primary mt-5 w-full cursor-pointer justify-center !py-4"
      >
        Open email draft <ArrowUpRight className="size-4" />
      </button>
      <p aria-live="polite" className="mt-4 text-center text-sm text-subtle">
        {draftOpened ? "Finish sending your message in your email app. You can also email us directly at " : "Opens your email app with your message. You can also contact us at "}
        <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.
      </p>
    </form>
  );
}
