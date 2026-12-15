"use client";

import { Suspense, useId, useState, useSyncExternalStore, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Eye, EyeOff, Info } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/**
 * Development placeholder for the login and signup forms, used until
 * site.links.appLogin / site.links.appSignup point at the real application.
 *
 * On submit it validates input, then shows a status message. Nothing is sent
 * or stored anywhere (handoff rule 9: clearly marked development placeholders).
 */

export type AuthMode = "login" | "signup";

type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "password";
  autoComplete: string;
  half?: boolean;
};

const FIELDS: Record<AuthMode, readonly Field[]> = {
  login: [
    { name: "email", label: "Email", type: "email", autoComplete: "email" },
    { name: "password", label: "Password", type: "password", autoComplete: "current-password" },
  ],
  signup: [
    { name: "firstName", label: "First name", type: "text", autoComplete: "given-name", half: true },
    { name: "lastName", label: "Last name", type: "text", autoComplete: "family-name", half: true },
    { name: "email", label: "Work email", type: "email", autoComplete: "email" },
    { name: "company", label: "Company", type: "text", autoComplete: "organization" },
    { name: "password", label: "Password", type: "password", autoComplete: "new-password" },
  ],
};

const SUBMIT_LABEL: Record<AuthMode, string> = {
  login: "Log in",
  signup: "Create account",
};

/** Longest valid email address (RFC 5321), so a crafted query string can't flood the field. */
const MAX_EMAIL_LENGTH = 254;

const noopSubscribe = () => () => {};

/**
 * False in the server HTML and during hydration, true once the client has taken
 * over. Until then the submit handler is not attached, so a native submit would
 * send the fields (including the password) as a GET query string.
 */
function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

type InputProps = {
  id: string;
  field: Field;
  error?: string;
  defaultValue?: string;
  type?: Field["type"];
  className?: string;
};

function Input({ id, field, error, defaultValue, type = field.type, className }: InputProps) {
  return (
    <input
      id={id}
      name={field.name}
      type={type}
      required
      autoComplete={field.autoComplete}
      defaultValue={defaultValue}
      maxLength={field.type === "email" ? MAX_EMAIL_LENGTH : undefined}
      spellCheck={field.type === "text" ? undefined : false}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${id}-error` : undefined}
      className={cn(
        "block h-12 w-full rounded-lg border bg-white px-4 type-body text-ink placeholder:text-muted/70 transition-colors focus:border-ink focus:ring-2 focus:ring-ink/10 focus:outline-none",
        error ? "border-danger" : "border-line-strong",
        className,
      )}
    />
  );
}

/** Reads ?email= (sent by the homepage hero form). Must render inside <Suspense>. */
function EmailFromQuery(props: Omit<InputProps, "defaultValue">) {
  const searchParams = useSearchParams();
  const email = (searchParams.get("email") ?? "").trim().slice(0, MAX_EMAIL_LENGTH);
  return <Input {...props} defaultValue={email} />;
}

function PasswordInput({ id, field, error }: { id: string; field: Field; error?: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <Input id={id} field={field} error={error} type={visible ? "text" : "password"} className="pr-14" />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label="Show password"
        aria-pressed={visible}
        aria-controls={id}
        className="absolute top-1/2 right-1 flex size-10 -translate-y-1/2 items-center justify-center rounded-lg text-muted transition-colors hover:bg-sand hover:text-ink"
      >
        {visible ? <EyeOff aria-hidden="true" className="size-4.5" /> : <Eye aria-hidden="true" className="size-4.5" />}
      </button>
    </div>
  );
}

export function AuthForm({
  mode,
  describedBy,
  className,
}: {
  mode: AuthMode;
  /** id of text that describes the form, such as the consent notice. */
  describedBy?: string;
  className?: string;
}) {
  const fields = FIELDS[mode];
  const formId = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  /** Valid submissions so far. 0 hides the message; each new value re-announces it. */
  const [submissions, setSubmissions] = useState(0);
  const hydrated = useHydrated();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    // Never navigate and never send anything: authentication is not connected.
    event.preventDefault();
    const form = event.currentTarget;

    const nextErrors: Record<string, string> = {};
    for (const field of fields) {
      const el = form.elements.namedItem(field.name);
      if (!(el instanceof HTMLInputElement)) continue;
      // `required` accepts whitespace-only text; email inputs already strip it, passwords may contain it.
      const blank = field.type === "text" && el.value.trim() === "";
      if (blank || el.validity.valueMissing) nextErrors[field.name] = `${field.label} is required.`;
      else if (el.validity.typeMismatch) nextErrors[field.name] = `Enter a valid ${field.label.toLowerCase()}.`;
      else if (!el.checkValidity()) nextErrors[field.name] = el.validationMessage;
    }
    setErrors(nextErrors);

    const firstInvalid = fields.find((field) => nextErrors[field.name]);
    if (firstInvalid) {
      setSubmissions(0);
      (form.elements.namedItem(firstInvalid.name) as HTMLElement | null)?.focus();
      return;
    }
    setSubmissions((count) => count + 1);
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby={describedBy} className={className}>
      <p className="flex items-start gap-2 rounded-xl bg-tint-sand px-4 py-3 type-small font-medium text-tint-sand-fg">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        Development placeholder: not connected to authentication
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {fields.map((field) => {
          const id = `${formId}-${field.name}`;
          const error = errors[field.name];
          const inputProps = { id, field, error };
          return (
            <div key={field.name} className={cn(!field.half && "sm:col-span-2")}>
              <label htmlFor={id} className="type-small font-semibold">
                {field.label}
              </label>
              <div className="mt-1.5">
                {field.type === "password" ? (
                  <PasswordInput {...inputProps} />
                ) : mode === "signup" && field.name === "email" ? (
                  // The fallback is the same field, empty, so the form is usable before the query is read.
                  <Suspense fallback={<Input {...inputProps} />}>
                    <EmailFromQuery {...inputProps} />
                  </Suspense>
                ) : (
                  <Input {...inputProps} />
                )}
              </div>
              {error && (
                <p id={`${id}-error`} className="mt-1.5 type-small font-medium text-danger">
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Disabled until hydration: a disabled default button also blocks implicit (Enter key) submission. */}
      <Button type="submit" size="lg" disabled={!hydrated} className="mt-7 w-full">
        {SUBMIT_LABEL[mode]}
      </Button>

      {/* Always rendered so assistive technology announces the message when it appears.
          The key remounts the message on every valid submit, so a repeat submit is announced too. */}
      <div role="status">
        {submissions > 0 && (
          <p key={submissions} className="mt-5 flex items-start gap-3 rounded-xl border border-line bg-paper px-4 py-3 type-small text-ink-2">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-600" />
            <span>
              <span className="font-semibold text-ink">Development placeholder: nothing was sent.</span> Authentication isn&apos;t
              connected yet, so your details were not submitted or stored.
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
