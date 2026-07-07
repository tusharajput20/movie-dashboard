export const TMDB_BASE_URL = "https://api.themoviedb.org/3";
export const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export const POSTER_SIZES = {
  thumbnail: "w185",
  card: "w342",
  detail: "w500",
  original: "original",
} as const;

export const BACKDROP_SIZES = {
  card: "w780",
  detail: "w1280",
  original: "original",
} as const;
