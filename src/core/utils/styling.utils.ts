import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines Tailwind CSS classes efficiently, resolving any conflicts.
 */
export function composeStyles(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
