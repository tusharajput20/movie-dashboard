import { Metadata } from "next";
import { movieService } from "@/services/movie.service";
import MovieDetails from "@/components/movie/MovieDetails";
import EmptyState from "@/components/common/EmptyState";

interface MoviePageProps {
  params: Promise<{
    id: string;
  }>;
}

/**
 * Dynamic metadata generator for SEO optimization.
 * Awaits path parameters, queries TMDB, and returns metadata keys.
 */
export async function generateMetadata({ params }: MoviePageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const movieId = parseInt(resolvedParams.id, 10);

  if (isNaN(movieId)) {
    return { title: "Movie Details | Movie Explorer" };
  }

  try {
    const movie = await movieService.getMovieDetails(movieId);
    if (!movie) {
      return { title: "Movie Not Found | Movie Explorer" };
    }
    return {
      title: `${movie.title} | Movie Explorer`,
      description: movie.overview
        ? `${movie.overview.substring(0, 155)}...`
        : "View detailed statistics, budget, rating, and description.",
    };
  } catch {
    return { title: "Movie Details | Movie Explorer" };
  }
}

/**
 * MoviePage Dynamic Page Component (Server Component)
 */
export default async function MoviePage({ params }: MoviePageProps) {
  const resolvedParams = await params;
  const movieId = parseInt(resolvedParams.id, 10);

  if (isNaN(movieId)) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <EmptyState
          title="Invalid Movie ID"
          description="The provided movie ID is not a valid number. Please go back and select another movie."
        />
      </div>
    );
  }

  const movie = await movieService.getMovieDetails(movieId);

  if (!movie) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <EmptyState
          title="Movie not found"
          description="We couldn't retrieve the details for this movie. It may have been removed or does not exist."
        />
      </div>
    );
  }

  return <MovieDetails movie={movie} />;
}
