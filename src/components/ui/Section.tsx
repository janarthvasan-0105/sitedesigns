import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Copy } from "./Copy";

type Tone = "paper" | "sand" | "white" | "ink";

/**
 * Section tones on the white content panel:
 * - paper and white: the panel itself (white).
 * - sand: a full-width soft band.
 * - ink: a dark, rounded panel inset within the page margins.
 */
const tones: Record<Exclude<Tone, "ink">, string> = {
  paper: "bg-white text-ink",
  sand: "bg-sand text-ink",
  white: "bg-white text-ink",
};

export function Section({
  tone = "paper",
  id,
  className,
  containerClassName,
  children,
  labelledBy,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  if (tone === "ink") {
    return (
      <section id={id} aria-labelledby={labelledBy} className={cn("bg-white py-6 md:py-10", className)}>
        <div className="container-page">
          <div className={cn("on-dark relative overflow-hidden rounded-[var(--radius-panel)] bg-ink px-5 py-14 text-white sm:px-10 md:py-20 lg:px-14", containerClassName)}>
            {children}
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("py-20 md:py-28", tones[tone], className)}>
      <div className={cn("container-page", containerClassName)}>{children}</div>
    </section>
  );
}

export function Eyebrow({ children, className, dark }: { children: ReactNode; className?: string; dark?: boolean }) {
  return <p className={cn("kicker inline-flex items-center gap-2", dark && "text-white/65", className)}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  id,
  dark,
  as: Tag = "h2",
  size = "default",
  className,
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  id?: string;
  dark?: boolean;
  as?: "h1" | "h2" | "h3";
  /** default: inner-page section title (48px at 1440). large: homepage section title (56px at 1440). */
  size?: "default" | "large";
  className?: string;
  action?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto max-w-3xl items-center text-center" : "max-w-3xl",
        action && align === "left" && "md:max-w-none md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-4", align === "center" && "items-center", action && "max-w-3xl")}>
        {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
        <Tag id={id} className={size === "large" ? "type-display-3" : "type-display-4"}>
          {title}
        </Tag>
        {description && (
          <p className={cn("mt-2 max-w-2xl type-body text-pretty", dark ? "text-white/75" : "text-ink-2")}>
            <Copy dark={dark}>{description}</Copy>
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
