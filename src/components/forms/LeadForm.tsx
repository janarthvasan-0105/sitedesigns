"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Info, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/**
 * Contact/demo form (handoff section 8), shared by Book a Demo, Contact Sales,
 * Contact, Support, Partners and Press.
 *
 * Submission: if `endpoint` is set (pass site.forms.endpoint), the form POSTs
 * JSON there. Otherwise it validates and shows a clearly marked development
 * placeholder message, and nothing is sent (handoff rule 9).
 */

export type LeadFormVariant = "demo" | "sales" | "contact" | "support" | "partner" | "press";

type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "url" | "tel" | "select" | "textarea";
  required?: boolean;
  autoComplete?: string;
  options?: readonly string[];
  half?: boolean;
  placeholder?: string;
};

const name: Field[] = [
  { name: "firstName", label: "First name", type: "text", required: true, autoComplete: "given-name", half: true },
  { name: "lastName", label: "Last name", type: "text", required: true, autoComplete: "family-name", half: true },
];
const workEmail: Field = { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email" };
const email: Field = { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" };
const company: Field = { name: "company", label: "Company", type: "text", required: true, autoComplete: "organization", half: true };
const jobTitle: Field = { name: "jobTitle", label: "Job title", type: "text", autoComplete: "organization-title", half: true };
const teamSize: Field = {
  name: "teamSize",
  label: "Team size",
  type: "select",
  required: true,
  options: ["1–10", "11–50", "51–200", "201–1,000", "1,000+"],
};
const message = (required = false, label = "How can we help?"): Field => ({ name: "message", label, type: "textarea", required });

const FIELDS: Record<LeadFormVariant, Field[]> = {
  demo: [...name, workEmail, company, jobTitle, teamSize, message(false, "What would you like to see?")],
  sales: [
    ...name,
    workEmail,
    company,
    jobTitle,
    teamSize,
    { name: "interest", label: "I'm interested in", type: "select", required: true, options: ["Plans and pricing", "Enterprise requirements", "Security review", "Something else"] },
    message(),
  ],
  contact: [...name, email, { name: "subject", label: "Subject", type: "text", required: true }, message(true, "Message")],
  support: [
    ...name,
    email,
    { name: "topic", label: "Topic", type: "select", required: true, options: ["Account and billing", "Technical issue", "Integrations", "Data question", "Something else"] },
    message(true, "Describe the issue"),
  ],
  partner: [
    ...name,
    workEmail,
    company,
    { name: "website", label: "Company website", type: "url", autoComplete: "url", half: true, placeholder: "https://" },
    { name: "partnerType", label: "Partnership type", type: "select", required: true, options: ["Technology partner", "Agency or solutions partner", "Referral partner"] },
    message(false, "Tell us about your company"),
  ],
  press: [...name, email, { name: "outlet", label: "Publication or outlet", type: "text", required: true }, message(true, "Your enquiry")],
};

const SUBMIT_LABEL: Record<LeadFormVariant, string> = {
  demo: "Book my demo",
  sales: "Contact sales",
  contact: "Send message",
  support: "Submit request",
  partner: "Apply to partner",
  press: "Send enquiry",
};

type Status = { kind: "idle" } | { kind: "submitting" } | { kind: "sent" } | { kind: "placeholder" } | { kind: "error"; message: string };

export function LeadForm({
  variant,
  endpoint,
  className,
}: {
  variant: LeadFormVariant;
  endpoint?: string | null;
  className?: string;
}) {
  const fields = FIELDS[variant];
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    // Honeypot: real users never fill this hidden field.
    const data = new FormData(form);
    if (data.get("company_website_confirm")) return;

    const nextErrors: Record<string, string> = {};
    for (const field of fields) {
      const el = form.elements.namedItem(field.name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;
      if (el && !el.checkValidity()) {
        nextErrors[field.name] =
          el.validity.valueMissing ? `${field.label} is required.`
          : el.validity.typeMismatch ? `Enter a valid ${field.label.toLowerCase()}.`
          : el.validationMessage;
      }
    }
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    const payload: Record<string, string> = { formType: variant, page: window.location.pathname };
    for (const field of fields) payload[field.name] = String(data.get(field.name) ?? "");

    if (!endpoint) {
      setStatus({ kind: "placeholder" });
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      setStatus({ kind: "sent" });
      form.reset();
    } catch {
      setStatus({ kind: "error", message: "Something went wrong and your message was not sent. Please try again." });
    }
  }

  if (status.kind === "sent" || status.kind === "placeholder") {
    return (
      <div role="status" className={cn("rounded-[var(--radius-panel)] border border-line bg-white p-8 shadow-card", className)}>
        {status.kind === "sent" ? (
          <>
            <CheckCircle2 aria-hidden="true" className="size-10 text-tint-mint-fg" />
            <p className="mt-4 type-title font-medium">Thanks, we&apos;ve received your message.</p>
            <p className="mt-2 text-muted">The right team will get back to you shortly.</p>
          </>
        ) : (
          <>
            <Info aria-hidden="true" className="size-10 text-brand-600" />
            <p className="mt-4 type-title font-medium">Development placeholder: nothing was sent</p>
            <p className="mt-2 text-muted">
              Your details passed validation, but this form is not connected to a backend yet. Set <code className="rounded bg-sand px-1.5 py-0.5 type-small">site.forms.endpoint</code> to
              enable submissions.
            </p>
          </>
        )}
        <Button variant="secondary" size="sm" className="mt-6" onClick={() => setStatus({ kind: "idle" })}>
          Back to the form
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-describedby={`${formId}-privacy`}
      className={cn("rounded-[var(--radius-panel)] border border-line bg-white p-6 shadow-card md:p-8", className)}
    >
      {!endpoint && (
        <p className="mb-6 flex items-start gap-2 rounded-xl bg-tint-sand px-4 py-3 type-small text-tint-sand-fg">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          Development placeholder: this form validates input but does not send it yet.
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => {
          const id = `${formId}-${field.name}`;
          const error = errors[field.name];
          const describedBy = error ? `${id}-error` : undefined;
          const control = cn(
            "mt-1.5 block w-full rounded-lg border bg-white px-4 type-body text-ink placeholder:text-muted/70 transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10",
            error ? "border-danger" : "border-line-strong",
          );
          return (
            <div key={field.name} className={cn(!field.half && "sm:col-span-2")}>
              <label htmlFor={id} className="type-small font-semibold">
                {field.label}
                {field.required ? (
                  <span aria-hidden="true" className="text-danger">
                    {" "}
                    *
                  </span>
                ) : (
                  <span className="font-normal text-muted"> (optional)</span>
                )}
              </label>
              {field.type === "select" ? (
                <select
                  id={id}
                  name={field.name}
                  required={field.required}
                  aria-invalid={Boolean(error)}
                  aria-describedby={describedBy}
                  defaultValue=""
                  className={cn(control, "h-12 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%236b665c%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10")}
                >
                  <option value="" disabled>
                    Select…
                  </option>
                  {field.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : field.type === "textarea" ? (
                <textarea
                  id={id}
                  name={field.name}
                  required={field.required}
                  rows={4}
                  aria-invalid={Boolean(error)}
                  aria-describedby={describedBy}
                  className={cn(control, "py-3")}
                />
              ) : (
                <input
                  id={id}
                  name={field.name}
                  type={field.type}
                  required={field.required}
                  autoComplete={field.autoComplete}
                  placeholder={field.placeholder}
                  aria-invalid={Boolean(error)}
                  aria-describedby={describedBy}
                  className={cn(control, "h-12")}
                />
              )}
              {error && (
                <p id={`${id}-error`} className="mt-1.5 type-small font-medium text-danger">
                  {error}
                </p>
              )}
            </div>
          );
        })}
        {/* Honeypot */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${formId}-hp`}>Leave this field empty</label>
          <input id={`${formId}-hp`} name="company_website_confirm" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {status.kind === "error" && (
        <p role="alert" className="mt-5 rounded-xl bg-tint-rose px-4 py-3 type-small font-medium text-tint-rose-fg">
          {status.message}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${formId}-privacy`} className="type-small text-muted">
          By submitting, you agree to our{" "}
          <Link href="/privacy-policy/" className="font-medium text-ink underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
        <Button type="submit" disabled={status.kind === "submitting"} className="shrink-0">
          {status.kind === "submitting" && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
          {SUBMIT_LABEL[variant]}
        </Button>
      </div>
    </form>
  );
}
