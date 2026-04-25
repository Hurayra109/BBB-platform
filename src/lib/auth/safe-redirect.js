export function getSafeNextPath(value, fallback = "/dashboard") {
  const nextPath = String(value || "").trim();

  if (!nextPath) return fallback;
  if (!nextPath.startsWith("/")) return fallback;
  if (nextPath.startsWith("//")) return fallback;
  if (nextPath.includes("://")) return fallback;

  return nextPath;
}