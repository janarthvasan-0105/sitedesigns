import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "accent" | "dark" | "secondary" | "ghost" | "inverse" | "outlineDark";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-normal whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  // Yellow-lime fill, ink text (15:1): the main conversion action.
  primary: "bg-brand-500 text-ink hover:bg-brand-400",
  // Same as primary; kept as a separate name for call sites that mean "accent".
  accent: "bg-brand-500 text-ink hover:bg-brand-400",
  // Solid ink, for use on yellow or tinted panels.
  dark: "bg-ink text-white hover:bg-ink/85",
  // Ink outline: secondary actions and "Explore…" buttons.
  secondary: "bg-transparent text-ink ring-1 ring-ink ring-inset hover:bg-ink/[0.04]",
  ghost: "text-ink hover:bg-ink/5",
  // For dark sections.
  inverse: "bg-white text-ink hover:bg-white/90",
  outlineDark: "text-white ring-1 ring-white/40 ring-inset hover:bg-white/5 hover:ring-white",
};

const sizes: Record<Size, string> = {
  // Header and compact actions: 40px tall, 14px text (16px from 1920).
  sm: "h-10 px-4 type-small",
  // In-section actions: 48px tall, 16px text (18px from 1920).
  md: "h-12 px-5 type-body",
  // Hero, plan and closing-CTA actions: as md, stepping up to 56px tall with 20px text from 1024.
  lg: "h-12 px-5 type-body lg:h-14 lg:px-6 lg:type-intro",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  /** Open an external URL in a new tab (default true). Set false for in-flow destinations such as the app login. */
  newTab?: boolean;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

export function ButtonLink({ href, variant = "primary", size = "md", arrow, className, newTab = true, children, ...rest }: ButtonLinkProps) {
  const external = /^https?:\/\//.test(href);
  const content = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />}
    </>
  );
  if (external) {
    return (
      <a
        href={href}
        className={cn("group", buttonClasses(variant, size, className))}
        {...(newTab ? { rel: "noopener noreferrer", target: "_blank" } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cn("group", buttonClasses(variant, size, className))} {...rest}>
      {content}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant; size?: Size }) {
  return <button className={buttonClasses(variant, size, className)} {...props} />;
}

/** Inline text link with an arrow, for "Explore…" style links. */
export function ArrowLink({
  href,
  children,
  className,
  onClick,
  dark,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  /** White text, for ink sections. */
  dark?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-1.5 type-body underline decoration-1 underline-offset-[5px] transition-[text-decoration-color]",
        dark ? "text-white decoration-white/35 hover:decoration-white" : "text-ink decoration-ink/25 hover:decoration-ink",
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
