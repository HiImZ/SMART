/** Join paths against Astro base (e.g. /SMART/). */
export function withBase(path = "/") {
  const base = import.meta.env.BASE_URL || "/";
  if (/^(https?:|mailto:|tel:|sms:|#)/.test(path)) return path;
  const normalized = path.startsWith("/") ? path.slice(1) : path;
  return `${base}${normalized}`;
}
