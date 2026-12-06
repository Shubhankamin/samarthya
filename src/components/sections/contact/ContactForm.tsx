"use client";

import { useId, useState, type FormEvent } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const ENQUIRY_TYPES = ["Coco Husk Chips", "Bulk / trade enquiry", "Partnership", "Other"] as const;

type Field = "name" | "email" | "phone" | "company" | "type" | "message";
type Errors = Partial<Record<Field, string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const get = (k: Field) => String(data.get(k) ?? "").trim();
  if (get("name").length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(get("email"))) errors.email = "Please enter a valid email address.";
  const phone = get("phone");
  if (phone && !/^[+()\d\s-]{7,20}$/.test(phone)) errors.phone = "Please enter a valid phone number.";
  if (!get("type")) errors.type = "Please choose an enquiry type.";
  if (get("message").length < 10) errors.message = "Please write a message of at least 10 characters.";
  return errors;
}

/**
 * Business enquiry form with accessible client-side validation.
 *
 * NOT CONNECTED: there is no submission backend yet. On a valid submit the
 * form says so plainly instead of pretending the message was sent. When a
 * backend is added (Server Action / email service), keep the honeypot and
 * add server-side validation + rate limiting.
 */
export function ContactForm() {
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "preview">("idle");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (String(data.get("website") ?? "")) return; // honeypot: silently drop bots
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      const first = Object.keys(found)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("preview");
  };

  const fieldId = (f: Field) => `${uid}-${f}`;
  const errId = (f: Field) => `${uid}-${f}-error`;
  const control = (f: Field) =>
    cn(
      "w-full border-b bg-transparent py-3 text-body text-ivory-100 outline-none transition-colors placeholder:text-ink-subtle focus-visible:border-gold-400 focus-visible:outline-none",
      errors[f] ? "border-error" : "border-line-strong hover:border-ivory-500",
    );
  const describe = (f: Field) => (errors[f] ? { "aria-invalid": true, "aria-describedby": errId(f) } : {});

  const label = (f: Field, text: string, optional = false) => (
    <label htmlFor={fieldId(f)} className="eyebrow text-ink-muted">
      {text} {optional ? <span className="normal-case tracking-normal text-ink-subtle">(optional)</span> : <span aria-hidden className="text-gold-400">*</span>}
    </label>
  );
  const error = (f: Field) =>
    errors[f] && (
      <p id={errId(f)} className="flex items-center gap-2 text-small text-error">
        <CircleAlert aria-hidden strokeWidth={1.5} className="size-4" /> {errors[f]}
      </p>
    );

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-8" aria-describedby={`${uid}-note`}>
      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          {label("name", "Name")}
          <input id={fieldId("name")} name="name" autoComplete="name" required className={control("name")} {...describe("name")} />
          {error("name")}
        </div>
        <div className="flex flex-col gap-2">
          {label("email", "Email")}
          <input id={fieldId("email")} name="email" type="email" autoComplete="email" required className={control("email")} {...describe("email")} />
          {error("email")}
        </div>
        <div className="flex flex-col gap-2">
          {label("phone", "Phone", true)}
          <input id={fieldId("phone")} name="phone" type="tel" autoComplete="tel" className={control("phone")} {...describe("phone")} />
          {error("phone")}
        </div>
        <div className="flex flex-col gap-2">
          {label("company", "Company", true)}
          <input id={fieldId("company")} name="company" autoComplete="organization" className={control("company")} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {label("type", "Enquiry type")}
        <select id={fieldId("type")} name="type" required defaultValue="" className={cn(control("type"), "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 fill=%22none%22 stroke=%22%23c6a477%22 stroke-width=%221.5%22><path d=%22M2 4l4 4 4-4%22/></svg>')] bg-[right_0.25rem_center] bg-no-repeat pr-8")} {...describe("type")}>
          <option value="" disabled className="bg-forest-950">Select an option</option>
          {ENQUIRY_TYPES.map((t) => (
            <option key={t} value={t} className="bg-forest-950">{t}</option>
          ))}
        </select>
        {error("type")}
      </div>

      <div className="flex flex-col gap-2">
        {label("message", "Message")}
        <textarea id={fieldId("message")} name="message" rows={5} required className={cn(control("message"), "resize-y")} {...describe("message")} />
        {error("message")}
      </div>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${uid}-note`} className="max-w-sm text-small text-ink-subtle">
          Preview form: not yet connected, so messages are not sent.
        </p>
        <Button type="submit" arrow className="w-full sm:w-auto">
          Send enquiry
        </Button>
      </div>

      <div role="status" aria-live="polite">
        {status === "preview" && (
          <p className="flex items-start gap-3 border border-line-gold bg-forest-900 p-4 text-small text-ivory-100">
            <CircleCheck aria-hidden strokeWidth={1.5} className="mt-0.5 size-4 shrink-0 text-gold-400" />
            Thank you. Your details look complete, but this form is a preview
            and isn&rsquo;t connected yet, so your message has not been sent.
          </p>
        )}
      </div>
    </form>
  );
}
