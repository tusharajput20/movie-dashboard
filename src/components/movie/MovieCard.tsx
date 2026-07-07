import Link from "next/link";
import Image from "next/image";
import { Movie } from "@/types/movie";
import { getPosterUrl, formatDate } from "@/lib/utils";

interface MovieCardProps {
  movie: Movie;
}

/**
 * MovieCard Component
 *
 * Renders a clean card showing the poster image, rating badge,
 * title, and formatted release date. Links directly to /movie/[id].
 * Includes an inline CSS fallback layout if no poster image is available.
 */
export default function MovieCard({ movie }: MovieCardProps) {
  const hasPoster = !!movie.poster_path;
  const posterUrl = getPosterUrl(movie.poster_path, "card");
  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group flex flex-col overflow-hidden border border-gray-200 bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[2/3] w-full bg-gray-100">
        {hasPoster ? (
          <Image
            src={posterUrl}
            alt={`${movie.title} Poster`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover"
            priority={false}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
            <svg
              className="mb-2 h-10 w-10 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
              />
            </svg>
            <span className="text-sm font-semibold text-text-main">
              {movie.title}
            </span>
          </div>
        )}
        
        {/* Rating Badge */}
        <div className="absolute top-2 right-2 bg-white/95 px-2 py-1 text-xs font-bold text-brand shadow-sm border border-gray-200">
          ★ {movie.vote_average.toFixed(1)}
        </div>
      </div>
      
      <div className="flex flex-col p-4">
        <h3 className="line-clamp-1 text-sm font-bold text-text-main group-hover:text-brand">
          {movie.title}
        </h3>
        <p className="mt-1 text-xs text-text-muted">
          {releaseYear} • {formatDate(movie.release_date)}
        </p>
      </div>
    </Link>
  );
}
