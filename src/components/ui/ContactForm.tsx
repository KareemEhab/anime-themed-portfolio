"use client";
import { useState, type FormEvent } from "react";
import { profile } from "@/content/profile";
import { checkContact, readContact, type ContactErrors } from "@/lib/contact";
import { burstFrom } from "@/lib/bus";
import { play } from "@/lib/sound";

type Status = "idle" | "sending" | "sent" | "failed";
const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "email", label: "Your email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
] as const;

export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form));
    const found = checkContact(readContact(raw));
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(raw),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("sent");
      form.reset();
      play("success");
      burstFrom(form, 2);
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form className="form" onSubmit={send} noValidate>
      {fields.map((field) => (
        <div className="field" key={field.name}>
          <label htmlFor={field.name}>{field.label}</label>
          <input
            id={field.name}
            name={field.name}
            type={field.type}
            autoComplete={field.autoComplete}
            aria-invalid={Boolean(errors[field.name])}
            aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
          />
          {errors[field.name] && <p className="field-error" id={`${field.name}-error`}>{errors[field.name]}</p>}
        </div>
      ))}
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && <p className="field-error" id="message-error">{errors.message}</p>}
      </div>
      <div className="trap" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending" : "Send message"}
      </button>
      <p className="form-status" role="status">
        {status === "sent" && "Your message was sent. I'll reply by email."}
        {status === "failed" && (
          <>The message was not sent. Try again, or write to <a href={`mailto:${profile.email}`}>{profile.email}</a>.</>
        )}
      </p>
    </form>
  );
}
