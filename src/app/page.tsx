import SearchBar from "@/components/movie/SearchBar";
import MovieGrid from "@/components/movie/MovieGrid";
import EmptyState from "@/components/common/EmptyState";
import { movieService } from "@/services/movie.service";

interface HomeProps {
  searchParams: Promise<{
    search?: string;
  }>;
}

/**
 * Home Page (Server Component)
 *
 * Resolves searchParams using Next.js 15's Promise patterns. If a search query
 * exists, performs a query-based search. Otherwise, fetches trending movies.
 */
export default async function Home({ searchParams }: HomeProps) {
  // Await the searchParams promise as required by Next.js 15+
  const resolvedParams = await searchParams;
  const searchQuery = resolvedParams.search || "";

  // Perform search or load default trending list
  const isSearchActive = !!searchQuery;
  const movies = isSearchActive
    ? await movieService.searchMovies(searchQuery)
    : await movieService.getTrendingMovies();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Intro Header Section */}
      <div className="mb-8 text-center sm:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight text-text-main sm:text-4xl">
          {isSearchActive ? "Search Results" : "Trending Movies"}
        </h1>
        <p className="mt-2 text-sm text-text-muted">
          {isSearchActive
            ? `Showing matching search results for "${searchQuery}"`
            : "Browse the most popular movies trending today."}
        </p>
      </div>

      {/* Interactive Search Bar wrapper */}
      <div className="mb-10 flex justify-center sm:justify-start">
        <SearchBar />
      </div>

      {/* Grid section or fallback EmptyState */}
      {movies.length > 0 ? (
        <MovieGrid movies={movies} />
      ) : (
        <EmptyState
          title="No movies found"
          description={`We couldn't find any movies matching "${searchQuery}". Please check the spelling or try a different term.`}
        />
      )}
    </div>
  );
}
