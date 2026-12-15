/** Join class names, dropping any falsy values (false, null, undefined, 0, ""). */
export function cn(...classes: unknown[]) {
  return classes.filter((c): c is string => typeof c === "string" && c.length > 0).join(" ");
}
