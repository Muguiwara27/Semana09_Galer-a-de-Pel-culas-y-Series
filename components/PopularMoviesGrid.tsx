// PopularMoviesGrid — SSR Server Component (no 'use client')
// Receives pre-fetched data as props from the SSR home page.
// No browser APIs, no state, no effects — pure rendering.

import { OmdbMovie } from "@/lib/omdb";
import MovieCard from "./MovieCard";
import PopularGridClient from "./PopularGridClient";

interface PopularMoviesGridProps {
  movies: OmdbMovie[];
}

export default function PopularMoviesGrid({ movies }: PopularMoviesGridProps) {
  if (!movies.length) {
    return (
      <div className="text-center py-20 text-gray-500">
        <p>No se pudieron cargar las películas populares.</p>
      </div>
    );
  }

  return (
    <section id="populares" aria-labelledby="populares-heading" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-1 h-8 rounded-full bg-gradient-to-b from-amber-400 to-red-500" />
          <h2 id="populares-heading" className="text-2xl font-bold text-gray-100">
            Películas Populares
          </h2>
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-gray-700 to-transparent" />
        <span className="text-xs text-gray-500 bg-gray-800 px-3 py-1 rounded-full border border-gray-700">
          {movies.length} títulos · SSR
        </span>
      </div>

      {/* SSR-rendered grid — this HTML is in the initial server response */}
      <PopularGridClient movies={movies} />
    </section>
  );
}
