import { Movie, MovieDetails } from "@/types/movie";
import { TMDB_BASE_URL } from "@/constants/api";

// High-quality mock movies for out-of-the-box local development
const MOCK_MOVIES: Movie[] = [
  {
    id: 27205,
    title: "Inception",
    overview: "Cobb, a skilled thief who steals valuable secrets from deep within the subconscious during the dream state, is offered a chance to regain his old life as a payment for a task considered to be impossible: \"inception\", the implantation of another person's idea into a target's subconscious.",
    poster_path: "/o07wJyZvFW51z5jKfH1112R4AoM.jpg",
    backdrop_path: "/s3Tygm1ee1oG7slkd640kkiyOIw.jpg",
    release_date: "2010-07-15",
    vote_average: 8.4,
    vote_count: 35000,
    popularity: 120.5,
  },
  {
    id: 157336,
    title: "Interstellar",
    overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
    poster_path: "/gEU2Qv61fdV2j1vUjxg2LEzESnC.jpg",
    backdrop_path: "/xJHokZ82w2iHlh3AhIYHG07qxst.jpg",
    release_date: "2014-11-05",
    vote_average: 8.4,
    vote_count: 33000,
    popularity: 145.2,
  },
  {
    id: 155,
    title: "The Dark Knight",
    overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. The partnership proves to be effective, but they soon find themselves prey to a reign of chaos unleashed by a rising criminal mastermind known to the terrified citizens of Gotham as the Joker.",
    poster_path: "/qJ2tWGB2L2mIBVJ3674XFO6t1v1.jpg",
    backdrop_path: "/nMKdUUepdz8gZ50k7F1wPj9t6zI.jpg",
    release_date: "2008-07-16",
    vote_average: 8.5,
    vote_count: 31000,
    popularity: 110.8,
  },
  {
    id: 122,
    title: "The Lord of the Rings: The Return of the King",
    overview: "Aragorn is revealed as the heir to the ancient kings as he, Gandalf and the other members of the broken fellowship struggle to save Gondor from Sauron's forces. Meanwhile, Frodo and Sam bring the ring closer to the heart of Mount Doom.",
    poster_path: "/rC54V1avjdh7wEv56llKdh4fE9B.jpg",
    backdrop_path: "/2u76uVnzB1jWbq0W2X7YEXX765f.jpg",
    release_date: "2003-12-17",
    vote_average: 8.6,
    vote_count: 23000,
    popularity: 98.4,
  },
  {
    id: 680,
    title: "Pulp Fiction",
    overview: "A burger-loving hitman, his philosophical partner, a drug-addled gangster's moll, and a washed-up boxer converge in this sprawling, comedic crime caper. Their adventures unfurl in three stories that ingeniously trip back and forth in time.",
    poster_path: "/d5i283sfID52478R2wcQQaJ8Igu.jpg",
    backdrop_path: "/sua6j1d36izG7dFwS316C9vAcnR.jpg",
    release_date: "1994-09-10",
    vote_average: 8.5,
    vote_count: 26000,
    popularity: 85.6,
  },
  {
    id: 324857,
    title: "Spider-Man: Into the Spider-Verse",
    overview: "Struggling to find his place in the world while juggling school and family, Brooklyn teen Miles Morales is unexpectedly bitten by a radioactive spider and develops superpowers. When the infamous Kingpin constructs a portal to other universes, Miles meets several alternate versions of Spider-Man who must help him save New York City.",
    poster_path: "/iiZZNn2Z5w3921n6voQn44ZTACl.jpg",
    backdrop_path: "/7d52628eh5ge9V49E8640kkiyOIw.jpg",
    release_date: "2018-12-06",
    vote_average: 8.4,
    vote_count: 15000,
    popularity: 95.1,
  },
  {
    id: 13,
    title: "Forrest Gump",
    overview: "A man with a low IQ has accomplished great things in his life and been present during significant historical events—in each case, far exceeding what anyone imagined he could do. Yet, despite all the remarkable things he's done, Forrest never forgets his childhood sweetheart Jenny, who has always been his friend and the only person he ever loved.",
    poster_path: "/arw27qpWzw2WFGefBAj6GZmc4mF.jpg",
    backdrop_path: "/qdIMHd4YrcoG7y7FG5jf0sehpqd.jpg",
    release_date: "1994-06-23",
    vote_average: 8.5,
    vote_count: 25000,
    popularity: 90.3,
  },
  {
    id: 496243,
    title: "Parasite",
    overview: "All unemployed, Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.",
    poster_path: "/7IiTT05Z212z17n5Xnkhu2u652u.jpg",
    backdrop_path: "/ocU5u1CoR1U8BjCNd486CNt58e3.jpg",
    release_date: "2019-05-30",
    vote_average: 8.5,
    vote_count: 17000,
    popularity: 75.4,
  },
];

const MOCK_DETAILS: Record<number, MovieDetails> = {
  27205: {
    ...MOCK_MOVIES[0],
    genres: [
      { id: 28, name: "Action" },
      { id: 878, name: "Science Fiction" },
      { id: 12, name: "Adventure" },
    ],
    runtime: 148,
    tagline: "Your mind is the scene of the crime.",
    status: "Released",
    budget: 160000000,
    revenue: 828322032,
  },
  157336: {
    ...MOCK_MOVIES[1],
    genres: [
      { id: 12, name: "Adventure" },
      { id: 18, name: "Drama" },
      { id: 878, name: "Science Fiction" },
    ],
    runtime: 169,
    tagline: "Mankind was born on Earth. It was never meant to die here.",
    status: "Released",
    budget: 165000000,
    revenue: 675120017,
  },
  155: {
    ...MOCK_MOVIES[2],
    genres: [
      { id: 18, name: "Drama" },
      { id: 28, name: "Action" },
      { id: 80, name: "Crime" },
    ],
    runtime: 152,
    tagline: "Why So Serious?",
    status: "Released",
    budget: 185000000,
    revenue: 1004558444,
  },
  122: {
    ...MOCK_MOVIES[3],
    genres: [
      { id: 12, name: "Adventure" },
      { id: 14, name: "Fantasy" },
      { id: 28, name: "Action" },
    ],
    runtime: 201,
    tagline: "The eye of the enemy is moving.",
    status: "Released",
    budget: 94000000,
    revenue: 1146030912,
  },
  680: {
    ...MOCK_MOVIES[4],
    genres: [
      { id: 53, name: "Thriller" },
      { id: 80, name: "Crime" },
    ],
    runtime: 154,
    tagline: "Just because you are a character doesn't mean that you have character.",
    status: "Released",
    budget: 8000000,
    revenue: 213928762,
  },
  324857: {
    ...MOCK_MOVIES[5],
    genres: [
      { id: 28, name: "Action" },
      { id: 12, name: "Adventure" },
      { id: 16, name: "Animation" },
      { id: 878, name: "Science Fiction" },
    ],
    runtime: 117,
    tagline: "More than one wears the mask.",
    status: "Released",
    budget: 90000000,
    revenue: 375540831,
  },
  13: {
    ...MOCK_MOVIES[6],
    genres: [
      { id: 35, name: "Comedy" },
      { id: 18, name: "Drama" },
      { id: 10749, name: "Romance" },
    ],
    runtime: 142,
    tagline: "Life is like a box of chocolates...you never know what you're gonna get.",
    status: "Released",
    budget: 55000000,
    revenue: 677945399,
  },
  496243: {
    ...MOCK_MOVIES[7],
    genres: [
      { id: 35, name: "Comedy" },
      { id: 53, name: "Thriller" },
      { id: 18, name: "Drama" },
    ],
    runtime: 132,
    tagline: "Act like you own the place.",
    status: "Released",
    budget: 11400000,
    revenue: 263136294,
  },
};

/**
 * Checks if TMDB API environment variables are present and configured.
 */
function getApiCredentials() {
  const token = process.env.TMDB_ACCESS_TOKEN;
  const key = process.env.TMDB_API_KEY;
  return { token, key };
}

/**
 * Builds request options/headers for TMDB API call.
 */
function getFetchHeaders(token: string | undefined) {
  const headers: HeadersInit = {
    accept: "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return { headers };
}

/**
 * Fetches data from the TMDB API.
 */
async function fetchFromTmdb<T>(endpoint: string, queryParams: Record<string, string> = {}): Promise<T> {
  const { token, key } = getApiCredentials();
  
  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  
  // Apply query parameters
  if (key && !token) {
    url.searchParams.append("api_key", key);
  }
  
  Object.entries(queryParams).forEach(([k, v]) => {
    url.searchParams.append(k, v);
  });

  const response = await fetch(url.toString(), {
    next: { revalidate: 3600 }, // Cache response for 1 hour
    ...getFetchHeaders(token),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch from TMDB: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

export const movieService = {
  /**
   * Fetches daily trending movies.
   * Falls back to Mock Movies if TMDB API is unconfigured or fails.
   */
  getTrendingMovies: async (): Promise<Movie[]> => {
    const { token, key } = getApiCredentials();
    if (!token && !key) {
      // Simulate slight delay for realistic loader presentation
      await new Promise((resolve) => setTimeout(resolve, 500));
      return MOCK_MOVIES;
    }

    try {
      const data = await fetchFromTmdb<{ results: Movie[] }>("/trending/movie/day");
      return data.results || [];
    } catch (error) {
      console.error("Error in getTrendingMovies service, falling back to mock data:", error);
      return MOCK_MOVIES;
    }
  },

  /**
   * Searches movies by name.
   * Falls back to searching mock movies if API is offline.
   */
  searchMovies: async (query: string): Promise<Movie[]> => {
    if (!query || query.trim() === "") {
      return [];
    }

    const { token, key } = getApiCredentials();
    if (!token && !key) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      return MOCK_MOVIES.filter((movie) =>
        movie.title.toLowerCase().includes(query.toLowerCase())
      );
    }

    try {
      const data = await fetchFromTmdb<{ results: Movie[] }>("/search/movie", {
        query: query.trim(),
        language: "en-US",
      });
      return data.results || [];
    } catch (error) {
      console.error(`Error searching movies for "${query}":`, error);
      // Fallback to searching mock movies
      return MOCK_MOVIES.filter((movie) =>
        movie.title.toLowerCase().includes(query.toLowerCase())
      );
    }
  },

  /**
   * Fetches detailed data for a single movie.
   * Falls back to Mock Details if API credentials are not set.
   */
  getMovieDetails: async (id: number): Promise<MovieDetails | null> => {
    const { token, key } = getApiCredentials();
    if (!token && !key) {
      await new Promise((resolve) => setTimeout(resolve, 400));
      return MOCK_DETAILS[id] || null;
    }

    try {
      const detailData = await fetchFromTmdb<MovieDetails>(`/movie/${id}`);
      return detailData;
    } catch (error) {
      console.error(`Error fetching movie details for ID ${id}:`, error);
      return MOCK_DETAILS[id] || null;
    }
  },
};
