"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useActionState, useEffect, useLayoutEffect, useRef, useState, type ComponentProps, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { sendContact } from "@/app/contact/actions";
import { initialContactState, isTopic, limits, topics, validateContact, type ContactField, type ContactState } from "@/lib/contact";
import { site } from "@/lib/site";
import { buttonClass } from "./ui";

const controlClass =
  "mt-2 block min-h-12 w-full rounded-control border border-field bg-white px-4 py-3 aria-invalid:border-2 aria-invalid:border-danger";

const controlProps = (name: ContactField, error?: string, hint?: string) => ({
  id: `contact-${name}`,
  name,
  className: controlClass,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": [hint && `contact-${name}-hint`, error && `contact-${name}-error`].filter(Boolean).join(" ") || undefined,
});

function Field({ name, label, hint, error, children }: { name: ContactField; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`contact-${name}`} className="font-semibold">{label}</label>
      {hint && <p id={`contact-${name}-hint`} className="text-sm text-ink-soft">{hint}</p>}
      {children}
      {error && <p id={`contact-${name}-error`} className="mt-2 font-semibold text-danger">{error}</p>}
    </div>
  );
}

function TopicSelect({ defaultValue, ...props }: ComponentProps<"select"> & { defaultValue: string }) {
  return (
    // React resets the form after each action. The key makes the last choice the new default.
    <select key={defaultValue} defaultValue={defaultValue} required {...props}>
      <option value="">Choose a topic</option>
      {Object.entries(topics).map(([value, label]) => (
        <option key={value} value={value}>{label}</option>
      ))}
    </select>
  );
}

function TopicSelectFromUrl({ defaultValue, ...props }: ComponentProps<typeof TopicSelect>) {
  const param = useSearchParams().get("topic");
  // Keep the last topic from a link. The address loses it for a moment when the person leaves the page.
  const [topic, setTopic] = useState("");
  if (isTopic(param) && param !== topic) setTopic(param);
  return <TopicSelect {...props} defaultValue={defaultValue || topic} />;
}

const linkClass = "font-semibold text-navy underline underline-offset-4";

/** A failed request must not replace the page with an error, because the typed message would be lost. */
async function send(previous: ContactState, data: FormData): Promise<ContactState> {
  const failed = (message: string): ContactState => ({ status: "failed", message, values: validateContact(data).values, errors: {} });
  if (!navigator.onLine) return failed("Your phone or computer is offline. Your message was not sent. Connect to the internet and try again.");
  try {
    return await sendContact(previous, data);
  } catch {
    return failed("We could not confirm that your message was sent. Check your internet and try again.");
  }
}

export function ContactForm() {
  const [visit, setVisit] = useState(0);
  return <Form key={visit} onLeaveAfterSend={setVisit} />;
}

function Form({ onLeaveAfterSend }: { onLeaveAfterSend: Dispatch<SetStateAction<number>> }) {
  const [state, action, pending] = useActionState(send, initialContactState);
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const handled = useRef(initialContactState);

  useEffect(() => {
    // Effects run again when the person comes back to this page. Move focus once for each result.
    if (handled.current === state) return;
    handled.current = state;
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    else result.current?.focus();
  }, [state]);

  useLayoutEffect(() => {
    // Next.js keeps a visited page and its state. Start a new form after the person leaves the success message.
    if (state.status === "sent") return () => onLeaveAfterSend((visit) => visit + 1);
  }, [state.status, onLeaveAfterSend]);

  if (state.status === "sent") {
    return (
      <div className="border-l-4 border-green bg-mint-soft p-5 sm:p-8">
        <div ref={result} tabIndex={-1} role="status">
          <h3 className="text-heading">Your message was sent</h3>
          <p className="mt-2">We will use {state.values.email} to answer you. If that address is wrong, send the message again.</p>
        </div>
        {/* A plain GET loads the page again, so the form is empty. */}
        <form action="/contact" className="mt-6">
          <button type="submit" className={buttonClass("outline")}>Send another message</button>
        </form>
      </div>
    );
  }

  const { values, errors } = state;
  const errorCount = Object.keys(errors).length;
  const topicProps = { ...controlProps("topic", errors.topic), defaultValue: values.topic };

  return (
    <form
      ref={form}
      action={action}
      noValidate
      className="space-y-6"
    >
      <noscript>
        <p className="border-l-4 border-danger bg-paper p-4 font-semibold">This form needs JavaScript. Turn it on, or email or call us.</p>
      </noscript>
      <div role="status" className="empty:mb-0">
        {errorCount > 0 && (
          <p className="border-l-4 border-danger bg-paper p-4 font-semibold">
            Your message was not sent. {errorCount === 1 ? "Correct the 1 marked field." : `Correct the ${errorCount} marked fields.`}
          </p>
        )}
        {state.message && (
          <div ref={result} tabIndex={-1} className="border-l-4 border-danger bg-paper p-4">
            <p className="font-semibold">{state.message}</p>
            <p className="mt-2">
              Your text is still in the form. You can also email{" "}
              <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>{site.email}</a> or call{" "}
              <a href={site.phoneHref} className={`${linkClass} whitespace-nowrap`}>{site.phone}</a>.
            </p>
          </div>
        )}
      </div>

      <Field name="name" label="Your name" error={errors.name}>
        <input {...controlProps("name", errors.name)} defaultValue={values.name} autoComplete="name" maxLength={limits.name} required />
      </Field>
      <Field name="email" label="Email" error={errors.email}>
        <input {...controlProps("email", errors.email)} type="email" defaultValue={values.email} autoComplete="email" maxLength={limits.email} required />
      </Field>
      <Field name="phone" label="Phone (optional)" hint="A 10-digit Indian number." error={errors.phone}>
        <input {...controlProps("phone", errors.phone, "hint")} type="tel" defaultValue={values.phone} autoComplete="tel" maxLength={limits.phone} />
      </Field>
      <Field name="topic" label="Topic" error={errors.topic}>
        {/* Only this list waits for ?topic=. The rest of the form is in the static page. */}
        <Suspense fallback={<TopicSelect {...topicProps} />}>
          <TopicSelectFromUrl {...topicProps} />
        </Suspense>
      </Field>
      <Field name="message" label="Message" hint={`Up to ${limits.message} characters. Do not send passwords or bank details.`} error={errors.message}>
        <textarea {...controlProps("message", errors.message, "hint")} defaultValue={values.message} rows={6} maxLength={limits.message} required />
      </Field>

      <div hidden>
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" disabled={pending} className={`${buttonClass()} shrink-0 disabled:cursor-wait disabled:bg-field`}>
          {pending ? "Sending" : "Send message"}
        </button>
        <p className="text-sm text-ink-soft">
          We use these details to answer you. Read the <Link href="/privacy" className={linkClass}>privacy policy</Link>.
        </p>
      </div>
    </form>
  );
}
