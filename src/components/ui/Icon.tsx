import { icons, type IconName } from "@/lib/icons";
import { cn } from "@/lib/cn";
import type { Tint } from "@/content/types";

export function Icon({ name, className, strokeWidth = 1.75 }: { name: IconName; className?: string; strokeWidth?: number }) {
  const Component = icons[name];
  return <Component aria-hidden="true" className={cn("size-5 shrink-0", className)} strokeWidth={strokeWidth} />;
}

export const tintStyles: Record<Tint, { bg: string; fg: string }> = {
  orange: { bg: "bg-tint-orange", fg: "text-tint-orange-fg" },
  violet: { bg: "bg-tint-violet", fg: "text-tint-violet-fg" },
  mint: { bg: "bg-tint-mint", fg: "text-tint-mint-fg" },
  sky: { bg: "bg-tint-sky", fg: "text-tint-sky-fg" },
  rose: { bg: "bg-tint-rose", fg: "text-tint-rose-fg" },
  sand: { bg: "bg-tint-sand", fg: "text-tint-sand-fg" },
};

const TINT_ORDER: readonly Tint[] = ["orange", "violet", "mint", "sky", "rose", "sand"];

/** Tint for the item at `index` in a list, cycling through the palette in a fixed order. */
export function tintAt(index: number): Tint {
  return TINT_ORDER[((index % TINT_ORDER.length) + TINT_ORDER.length) % TINT_ORDER.length];
}

/** Icon inside a tinted rounded square, used on cards and in menus. */
export function TintIcon({
  name,
  tint = "orange",
  size = "md",
  className,
}: {
  name: IconName;
  tint?: Tint;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const t = tintStyles[tint];
  const box = { sm: "size-8 rounded-lg", md: "size-10 rounded-xl", lg: "size-12 rounded-2xl" }[size];
  const icon = { sm: "size-4", md: "size-5", lg: "size-6" }[size];
  return (
    <span className={cn("inline-flex items-center justify-center", box, t.bg, t.fg, className)}>
      <Icon name={name} className={icon} />
    </span>
  );
}
