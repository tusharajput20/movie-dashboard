import { TMDB_IMAGE_BASE_URL, POSTER_SIZES, BACKDROP_SIZES } from "@/constants/api";

/**
 * Constructs a fully qualified TMDB poster image URL.
 * Falls back to a placeholder if the path is null.
 */
export function getPosterUrl(
  path: string | null,
  size: keyof typeof POSTER_SIZES = "card"
): string {
  if (!path) {
    return "/images/poster-placeholder.png"; // We'll handle or allow standard CSS fallback
  }
  return `${TMDB_IMAGE_BASE_URL}/${POSTER_SIZES[size]}${path}`;
}

/**
 * Constructs a fully qualified TMDB backdrop image URL.
 * Falls back to an empty string or placeholder.
 */
export function getBackdropUrl(
  path: string | null,
  size: keyof typeof BACKDROP_SIZES = "detail"
): string {
  if (!path) {
    return "";
  }
  return `${TMDB_IMAGE_BASE_URL}/${BACKDROP_SIZES[size]}${path}`;
}

/**
 * Formats a runtime in minutes into a human-readable "Xh Ym" layout.
 */
export function formatRuntime(minutes: number | null): string {
  if (!minutes) return "N/A";
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (hours === 0) return `${remainingMinutes}m`;
  return `${hours}h ${remainingMinutes}m`;
}

/**
 * Formats a numeric USD amount into a currency string (e.g. $150,000,000).
 */
export function formatCurrency(amount: number): string {
  if (!amount || amount === 0) return "N/A";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats a date string into a user-friendly layout (e.g. Jun 22, 2026).
 */
export function formatDate(dateStr: string): string {
  if (!dateStr) return "N/A";
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}
