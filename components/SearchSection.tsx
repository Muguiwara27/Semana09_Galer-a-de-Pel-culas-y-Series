"use client";

// SearchSection — CSR Client Component
// Directive: 'use client' — required because:
//   1. useState manages query, results, loading, selected movie state
//   2. useEffect triggers debounced API calls on input changes
//   3. Uses browser input events for real-time filtering
//
// Strategy: CSR — The search experience must be interactive and instantaneous.
// SSR would require a full page reload on every keystroke, breaking the UX.
// CSR allows updating only the results grid without any navigation.

import { useState, useEffect, useRef } from "react";
import { OmdbMovie, searchMovies } from "@/lib/omdb";
import MovieCard from "./MovieCard";
import MovieDetailModal from "./MovieDetailModal";

export default function SearchSection() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<OmdbMovie[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Debounced search — fires 450ms after the user stops typing
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!query.trim()) {
      setResults([]);
      setSearched(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    debounceRef.current = setTimeout(async () => {
      try {
        const data = await searchMovies(query);
        setResults(data);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
        setSearched(true);
      }
    }, 450);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  const clearSearch = () => {
    setQuery("");
    setResults([]);
    setSearched(false);
    inputRef.current?.focus();
  };

  return (
    <section
      id="busqueda"
      aria-labelledby="busqueda-heading"
      className="max-w-7xl mx-auto px-4 sm:px-6 py-12"
    >
      {/* Section header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-1 h-8 rounded-full bg-gradient-to-b from-purple-400 to-blue-500" />
          <h2 id="busqueda-heading" className="text-2xl font-bold text-gray-100">
            Buscar Películas y Series
          </h2>
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-gray-700 to-transparent" />
        <span className="text-xs text-gray-500 bg-gray-800 px-3 py-1 rounded-full border border-gray-700">
          CSR · Tiempo real
        </span>
      </div>

      {/* Search input container */}
      <div className="relative max-w-2xl mx-auto mb-10 transition-transform duration-300 focus-within:scale-[1.02] focus-within:shadow-[0_0_30px_rgba(245,158,11,0.15)] rounded-2xl">
        {/* Search icon */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
          {loading ? (
            <svg className="w-5 h-5 animate-spin text-amber-400" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4l-3 3-3-3h4z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          )}
        </div>

        <input
          ref={inputRef}
          id="search-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Busca por título, actor, director…"
          className="search-input w-full bg-gray-900 border border-gray-700 hover:border-gray-600 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30 text-gray-100 placeholder-gray-500 rounded-2xl pl-12 pr-12 py-4 text-base outline-none transition-all duration-300"
          aria-label="Campo de búsqueda"
          autoComplete="off"
        />

        {/* Clear button */}
        {query && (
          <button
            id="search-clear-btn"
            onClick={clearSearch}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors duration-200"
            aria-label="Limpiar búsqueda"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Suggestions chips */}
      {!query && (
        <div className="flex flex-wrap justify-center gap-2 mb-10 fade-in">
          <span className="text-xs text-gray-600 self-center mr-1">Prueba con:</span>
          {["Marvel", "Breaking Bad", "Inception", "Friends", "Interstellar", "Suits"].map((s) => (
            <button
              key={s}
              id={`suggestion-${s.toLowerCase().replace(/\s/g, "-")}`}
              onClick={() => setQuery(s)}
              className="text-xs text-gray-400 bg-gray-800/60 hover:bg-amber-400/10 hover:text-amber-400 border border-gray-700 hover:border-amber-400/30 px-3 py-1.5 rounded-full transition-all duration-200"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Results count */}
      {searched && !loading && (
        <div className="text-sm text-gray-500 mb-4 fade-in">
          {results.length > 0 ? (
            <span>
              <span className="text-amber-400 font-semibold">{results.length}</span> resultado
              {results.length !== 1 ? "s" : ""} para{" "}
              <span className="text-white font-medium">"{query}"</span>
            </span>
          ) : (
            <span>
              Sin resultados para{" "}
              <span className="text-white font-medium">"{query}"</span>. Intenta con otra búsqueda.
            </span>
          )}
        </div>
      )}

      {/* Results grid */}
      {results.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 fade-in">
          {results.map((movie, i) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              delay={i * 50}
              onClick={() => setSelectedId(movie.imdbID)}
            />
          ))}
        </div>
      )}

      {/* Loading skeletons */}
      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="rounded-2xl overflow-hidden">
              <div className="skeleton aspect-[2/3] w-full" />
              <div className="p-3 space-y-2 bg-gray-900">
                <div className="skeleton h-3 rounded w-3/4" />
                <div className="skeleton h-2.5 rounded w-1/3" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty state (searched but no results) */}
      {searched && !loading && results.length === 0 && (
        <div className="text-center py-16 fade-in">
          <div className="text-5xl mb-4">🎭</div>
          <p className="text-gray-400 mb-2">No encontramos resultados.</p>
          <p className="text-gray-600 text-sm">Verifica la ortografía o prueba con otro término.</p>
        </div>
      )}

      {/* Detail modal */}
      {selectedId && (
        <MovieDetailModal
          imdbId={selectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </section>
  );
}
