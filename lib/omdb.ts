const API_KEY = "f1def80d";
const BASE_URL = "https://www.omdbapi.com";

export interface OmdbMovie {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
}

export interface OmdbDetail {
  imdbID: string;
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  imdbRating: string;
  imdbVotes: string;
  Type: string;
  totalSeasons?: string;
  Response: string;
  Error?: string;
}

export interface OmdbSearchResult {
  Search: OmdbMovie[];
  totalResults: string;
  Response: string;
  Error?: string;
}

/**
 * Search movies/series by keyword — used in CSR Search Section
 */
export async function searchMovies(query: string): Promise<OmdbMovie[]> {
  if (!query.trim()) return [];
  const res = await fetch(
    `${BASE_URL}/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
  );
  const data: OmdbSearchResult = await res.json();
  if (data.Response === "False") return [];
  return data.Search ?? [];
}

/**
 * Get full detail by IMDb ID — used in CSR Detail Modal
 */
export async function getMovieById(imdbId: string): Promise<OmdbDetail | null> {
  if (!imdbId) return null;
  const res = await fetch(
    `${BASE_URL}/?apikey=${API_KEY}&i=${imdbId}&plot=full`
  );
  const data: OmdbDetail = await res.json();
  if (data.Response === "False") return null;
  return data;
}

/**
 * Get movie by title and optional year — utility helper
 */
export async function getMovieByTitle(
  title: string,
  year?: string
): Promise<OmdbDetail | null> {
  const yearParam = year ? `&y=${year}` : "";
  const res = await fetch(
    `${BASE_URL}/?apikey=${API_KEY}&t=${encodeURIComponent(title)}${yearParam}&plot=full`
  );
  const data: OmdbDetail = await res.json();
  if (data.Response === "False") return null;
  return data;
}

/**
 * Pre-fetch a curated list for SSR home page
 * Combines multiple keyword searches into a de-duplicated list
 */
export async function getPopularMovies(): Promise<OmdbMovie[]> {
  const queries = ["avengers", "batman", "star wars", "spider-man", "inception"];
  const results = await Promise.all(queries.map((q) => searchMovies(q)));
  const flat = results.flat();
  // De-duplicate by imdbID
  const seen = new Set<string>();
  return flat.filter((m) => {
    if (seen.has(m.imdbID)) return false;
    seen.add(m.imdbID);
    return true;
  });
}
