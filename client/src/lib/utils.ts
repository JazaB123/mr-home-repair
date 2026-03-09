/**
 * Convert a Google Drive file ID to a publicly-viewable direct image URL.
 * NOTE: For production, download images locally and use local paths instead.
 */
export function driveUrl(fileId: string): string {
  return `https://lh3.googleusercontent.com/d/${fileId}`;
}

/** Clamp a number between min and max. */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/** Return a modulo result that is always positive. */
export function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

/** Delay execution by ms milliseconds. */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Truncate a string to maxLength, appending "…" if needed. */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength).trimEnd() + '…';
}

/** Kebab-case a string (for URL slugs). */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Join class names, filtering out falsy values. */
export function cx(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
