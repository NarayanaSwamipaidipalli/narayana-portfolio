"use client";

import { CircleAlert, CircleCheck, LoaderCircle, Mail, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { buttonClass } from "@/lib/button";
import { cn } from "@/lib/cn";

/**
 * Delivery modes
 *  1. NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY set → posts to Web3Forms (free tier) and
 *     reports the real result of that request.
 *  2. No key → composes the message in the visitor's own email app (mailto).
 *     The UI says exactly that; it never claims a message was sent.
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";
const ENDPOINT = "https://api.web3forms.com/submit";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type FieldName = "name" | "email" | "message";
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "sent" | "mailto" | "failed";

const EMPTY: Values = { name: "", email: "", message: "" };
const FIELD_ORDER: FieldName[] = ["name", "email", "message"];

function validateField(field: FieldName, raw: string): string | undefined {
  const value = raw.trim();
  switch (field) {
    case "name":
      if (!value) return "Enter your name.";
      if (value.length < 2) return "Name must be at least 2 characters.";
      return undefined;
    case "email":
      if (!value) return "Enter your email address.";
      if (!EMAIL_PATTERN.test(value)) return "Enter a valid email address, like name@example.com.";
      return undefined;
    case "message":
      if (!value) return "Write a message.";
      if (value.length < 10) return "Message must be at least 10 characters.";
      return undefined;
  }
}

function validate(values: Values): Errors {
  const errors: Errors = {};
  for (const field of FIELD_ORDER) {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }
  return errors;
}

const inputClass =
  "w-full rounded-xl border border-field-border bg-surface-solid px-4 py-3 text-base text-fg " +
  "transition-colors duration-200 placeholder:text-fg-muted " +
  "hover:border-fg-muted focus-visible:border-ring aria-invalid:border-danger";

export function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [honeypot, setHoneypot] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);

  const errorEntries = FIELD_ORDER.filter((field) => errors[field]).map((field) => [field, errors[field]!] as const);
  const submitting = status === "submitting";

  // After a failed submit, move focus to the summary so keyboard and
  // screen-reader users land on the list of problems.
  useEffect(() => {
    if (failedAttempts > 0) summaryRef.current?.focus();
  }, [failedAttempts]);

  const onChange = (field: FieldName) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    // Once a field has an error, re-check it as the visitor types so the message clears promptly.
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: validateField(field, value) }));
    }
    if (status === "sent" || status === "mailto" || status === "failed") setStatus("idle");
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      setFailedAttempts((count) => count + 1);
      return;
    }

    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();

    if (!ACCESS_KEY) {
      const subject = `Portfolio enquiry from ${name}`;
      const body = `${message}\n\n— ${name}\n${email}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    // Filled only by bots; pretend nothing happened.
    if (honeypot) return;

    setStatus("submitting");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio enquiry from ${name}`,
          from_name: "Portfolio contact form",
          name,
          email,
          message,
        }),
      });
      const result: unknown = await response.json().catch(() => null);
      const succeeded =
        response.ok && typeof result === "object" && result !== null && (result as { success?: unknown }).success === true;
      if (succeeded) {
        setValues(EMPTY);
        setStatus("sent");
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    }
  };

  const describedBy = (field: FieldName, hintId?: string) =>
    [errors[field] ? `contact-${field}-error` : null, hintId ?? null].filter(Boolean).join(" ") || undefined;

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="contact-form-title" className="glass card-shadow rounded-3xl p-6 sm:p-8">
      <h3 id="contact-form-title" className="text-xl font-semibold tracking-tight text-fg">
        Send a message
      </h3>
      <p className="mt-1.5 text-sm text-fg-muted">All fields are required.</p>

      {errorEntries.length > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby="contact-error-title"
          className="mt-6 rounded-2xl border border-danger/50 bg-danger/10 p-4"
        >
          <p id="contact-error-title" className="flex items-center gap-2 text-sm font-semibold text-danger">
            <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
            {errorEntries.length === 1 ? "There is a problem with 1 field" : `There are problems with ${errorEntries.length} fields`}
          </p>
          <ul className="mt-2 space-y-1 pl-6 text-sm">
            {errorEntries.map(([field, message]) => (
              <li key={field} className="list-disc text-danger">
                <a href={`#contact-${field}`} className="underline underline-offset-2 hover:no-underline">
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-fg">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={onChange("name")}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            className={cn(inputClass, "mt-2")}
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-2 text-sm text-danger">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-fg">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            value={values.email}
            onChange={onChange("email")}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            className={cn(inputClass, "mt-2")}
          />
          {errors.email ? (
            <p id="contact-email-error" className="mt-2 text-sm text-danger">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="block text-sm font-medium text-fg">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={values.message}
            onChange={onChange("message")}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message")}
            className={cn(inputClass, "mt-2 min-h-32 resize-y")}
          />
          {errors.message ? (
            <p id="contact-message-error" className="mt-2 text-sm text-danger">
              {errors.message}
            </p>
          ) : null}
        </div>

        {/* Honeypot: invisible to people, tempting to bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
          <label>
            Leave this field empty
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </label>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          aria-disabled={submitting || undefined}
          className={cn(buttonClass("primary", "lg"), "w-full sm:w-auto", submitting && "opacity-80")}
        >
          {submitting ? (
            <>
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : ACCESS_KEY ? (
            <>
              <Send className="size-4" aria-hidden="true" />
              Send message
            </>
          ) : (
            <>
              <Mail className="size-4" aria-hidden="true" />
              Continue in email app
            </>
          )}
        </button>
        <p id="contact-delivery-note" className="text-sm text-fg-muted">
          {ACCESS_KEY
            ? "Delivered through Web3Forms straight to my inbox."
            : "Opens your email app with this message filled in — you press send."}
        </p>
      </div>

      {/* One persistent live region so every outcome is announced. */}
      <div aria-live="polite" role="status">
        {status === "sent" ? (
          <p className="mt-5 flex items-start gap-2.5 rounded-2xl border border-tone-done/40 bg-tone-done/10 p-4 text-sm text-fg">
            <CircleCheck className="mt-0.5 size-4 shrink-0 text-tone-done" aria-hidden="true" />
            Message sent — thank you for reaching out.
          </p>
        ) : null}
        {status === "mailto" ? (
          <p className="mt-5 flex items-start gap-2.5 rounded-2xl border border-line bg-surface-2 p-4 text-sm text-fg-soft">
            <Mail className="mt-0.5 size-4 shrink-0 text-blue" aria-hidden="true" />
            <span>
              Your email app should now be open with the message ready. It hasn&apos;t been sent yet — press
              send there to deliver it. Nothing opened? Write to{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-blue underline underline-offset-2">
                {site.email}
              </a>
              .
            </span>
          </p>
        ) : null}
        {status === "failed" ? (
          <p className="mt-5 flex items-start gap-2.5 rounded-2xl border border-danger/50 bg-danger/10 p-4 text-sm text-fg">
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden="true" />
            <span>
              Your message was not sent — something went wrong while sending it. Your text is still here,
              so you can try again, or email me directly at{" "}
              <a href={`mailto:${site.email}`} className="font-medium text-blue underline underline-offset-2">
                {site.email}
              </a>
              .
            </span>
          </p>
        ) : null}
      </div>
    </form>
  );
}
