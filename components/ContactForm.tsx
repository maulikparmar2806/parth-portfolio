"use client";

import type { FormEvent } from "react";
import { profile } from "../data/profile";
import { ArrowUpRightIcon, MailIcon } from "./Icons";

const { form, channels } = profile.contact;
const fields = ["name", "subject", "message"] as const;

function openDraft(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const formElement = event.currentTarget;
  const draft = new FormData(formElement);
  const values = fields.map((field) => String(draft.get(field) ?? "").trim());
  const emptyField = fields[values.findIndex((value) => !value)];

  if (emptyField) {
    const input = formElement.elements.namedItem(emptyField) as HTMLInputElement | HTMLTextAreaElement;
    input.setCustomValidity(form.emptyFieldMessage);
    input.reportValidity();
    return;
  }

  const [name, subject, message] = values;
  const body = `${message.replace(/\r?\n/g, "\r\n")}\r\n\r\nBest regards,\r\n${name}`;
  const submitter = (event.nativeEvent as SubmitEvent).submitter;

  if (submitter instanceof HTMLButtonElement && submitter.value === "gmail") {
    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: channels.email.label,
      su: subject,
      body,
    });
    window.open(`https://mail.google.com/mail/?${params}`, "_blank", "noopener,noreferrer");
    return;
  }

  window.location.href =
    `${channels.email.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function clearValidity(event: FormEvent<HTMLInputElement | HTMLTextAreaElement>) {
  event.currentTarget.setCustomValidity("");
}

export function ContactForm() {
  return (
    <section className="draft-card" aria-labelledby="draft-heading">
      <h3 id="draft-heading">{form.heading}</h3>
      <p id="draft-instructions" className="draft-desc">
        {form.instructions}
      </p>
      <form
        className="draft-form"
        action={channels.email.href}
        method="post"
        encType="text/plain"
        onSubmit={openDraft}
        aria-describedby="draft-instructions"
      >
        <div className="draft-fields">
          <label>
            {form.nameLabel}
            <input
              name="name"
              autoComplete="name"
              placeholder={form.namePlaceholder}
              maxLength={80}
              required
              onInput={clearValidity}
            />
          </label>
          <label>
            {form.subjectLabel}
            <input
              name="subject"
              placeholder={form.subjectPlaceholder}
              maxLength={120}
              required
              onInput={clearValidity}
            />
          </label>
        </div>
        <label>
          {form.messageLabel}
          <textarea
            name="message"
            rows={5}
            placeholder={form.messagePlaceholder}
            maxLength={1500}
            required
            onInput={clearValidity}
          />
        </label>
        <div className="draft-actions">
          <button className="button button-primary" type="submit">
            <MailIcon className="size-4" />
            {form.submitLabel}
          </button>
          <button className="button button-secondary" type="submit" value="gmail">
            {form.gmailLabel}
            <ArrowUpRightIcon className="size-4" />
          </button>
        </div>
        <p className="draft-note">{form.note}</p>
      </form>
    </section>
  );
}
