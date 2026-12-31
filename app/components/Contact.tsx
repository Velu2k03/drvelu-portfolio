"use client";
import { useState } from "react";
import {
  Mail,
  Phone,
  ArrowRight,
  ArrowUpRight,
  Video,
  Github,
} from "lucide-react";
import { profile } from "../../lib/portfolio";
import { CopyText } from "./CopyText";
export function Contact() {
  const [draft, setDraft] = useState<{ text: string; href: string } | null>(
    null,
  );
  return (
    <section id="contact">
      <div className="wrap split">
        <div>
          <h2>Get in touch</h2>
          <p>
            Tell me what you want to build, which task takes too long or what
            role you’re hiring for. I’ll quote project work once we agree on the
            scope.
          </p>
          <a
            href={"mailto:" + profile.email}
            aria-label={"Email Velu at " + profile.email}
            className="plain"
          >
            <Mail />
            {profile.email}
          </a>
          <br />
          <a href={profile.phoneHref} className="plain">
            <Phone />
            {profile.phone}
          </a>
          <div className="actions">
            <a
              className="plain"
              target="_blank"
              rel="noopener"
              href={profile.github}
            >
              <Github />
              GitHub profile
            </a>
            <a
              className="plain"
              target="_blank"
              rel="noopener"
              href={profile.loom}
            >
              <Video />
              Video intro
            </a>
          </div>
        </div>
        <form
          id="inquiry"
          onChange={() => setDraft(null)}
          onSubmit={(event) => {
            event.preventDefault();
            const form = event.currentTarget;
            const data = new FormData(form);
            const name = String(data.get("sender")).trim(),
              message = String(data.get("message")).trim();
            if (!message) {
              const input = form.querySelector("textarea");
              input.setCustomValidity("Write a short message first.");
              input.reportValidity();
              return;
            }
            const text = "Hi Velu,\n\n" + message + "\n\n" + name;
            setDraft({
              text,
              href:
                "mailto:" +
                profile.email +
                "?subject=" +
                encodeURIComponent("Portfolio inquiry from " + name) +
                "&body=" +
                encodeURIComponent(text),
            });
          }}
        >
          <label>
            Your name
            <input
              autoComplete="name"
              name="sender"
              required
              maxLength={80}
              pattern=".*\S.*"
            />
          </label>
          <label>
            How can I help?
            <textarea
              name="message"
              required
              maxLength={900}
              rows={4}
              placeholder="I’m looking for help with…"
              onInput={(e) => e.currentTarget.setCustomValidity("")}
            />
          </label>
          <button className="btn primary">
            Prepare email <ArrowRight />
          </button>
          <small>
            Review the draft here, then send it from your email app.
          </small>
          {draft && (
            <div id="draft" aria-live="polite">
              <CopyText text={draft.text} label="Copy draft">
                <a className="plain" href={draft.href}>
                  Open email app <ArrowUpRight />
                </a>
              </CopyText>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
