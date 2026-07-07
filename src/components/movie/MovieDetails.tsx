import Image from "next/image";
import Link from "next/link";
import { MovieDetails as MovieDetailsType } from "@/types/movie";
import { getPosterUrl, formatDate, formatRuntime, formatCurrency } from "@/lib/utils";

interface MovieDetailsProps {
  movie: MovieDetailsType;
}

/**
 * MovieDetails Component
 *
 * Renders detail parameters of a single movie in a clean, minimal 2-column layout.
 * Displays title, tagline, genres, ratings, status info, and budget sheets.
 */
export default function MovieDetails({ movie }: MovieDetailsProps) {
  const hasPoster = !!movie.poster_path;
  const posterUrl = getPosterUrl(movie.poster_path, "detail");

  return (
    <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back link */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center text-sm font-semibold text-brand hover:text-brand-hover"
        >
          <svg
            className="mr-2 h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Movies
        </Link>
      </div>

      <div className="flex flex-col gap-8 md:flex-row">
        {/* Left Side: Poster Image */}
        <div className="w-full md:w-1/3">
          <div className="relative aspect-[2/3] w-full border border-gray-200 bg-gray-50 shadow-sm">
            {hasPoster ? (
              <Image
                src={posterUrl}
                alt={`${movie.title} Poster`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-gray-400">
                <svg
                  className="mb-3 h-16 w-16"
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
                <span className="text-base font-bold text-text-main">
                  {movie.title}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Information */}
        <div className="flex flex-1 flex-col justify-start">
          <header className="border-b border-gray-150 pb-4">
            <h1 className="text-3xl font-extrabold text-text-main sm:text-4xl">
              {movie.title}
            </h1>
            {movie.tagline && (
              <p className="mt-2 text-md italic text-text-muted">
                "{movie.tagline}"
              </p>
            )}
          </header>

          <section className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-text-muted">
            <span className="font-semibold text-brand">
              ★ {movie.vote_average.toFixed(1)} ({movie.vote_count.toLocaleString()} votes)
            </span>
            <span>•</span>
            <span>{formatDate(movie.release_date)}</span>
            <span>•</span>
            <span>{formatRuntime(movie.runtime)}</span>
          </section>

          {/* Genres Badges */}
          {movie.genres && movie.genres.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="inline-flex items-center border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-xs font-semibold text-text-muted"
                >
                  {genre.name}
                </span>
              ))}
            </div>
          )}

          {/* Overview */}
          <div className="mt-6">
            <h2 className="text-lg font-bold text-text-main">Overview</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-muted whitespace-pre-line">
              {movie.overview || "No overview available for this movie."}
            </p>
          </div>

          {/* Financials & Status Info Grid */}
          <div className="mt-8 border-t border-gray-200 pt-6">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-text-muted uppercase tracking-wider">
                  Status
                </dt>
                <dd className="mt-1 text-sm font-semibold text-text-main">
                  {movie.status || "N/A"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-text-muted uppercase tracking-wider">
                  Budget
                </dt>
                <dd className="mt-1 text-sm font-semibold text-text-main">
                  {formatCurrency(movie.budget)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-text-muted uppercase tracking-wider">
                  Revenue
                </dt>
                <dd className="mt-1 text-sm font-semibold text-text-main">
                  {formatCurrency(movie.revenue)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </article>
  );
}
