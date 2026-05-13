"use client";

// PopularGridClient — CSR thin wrapper
// Purpose: Adds onClick interactivity to the SSR-pre-rendered popular movies.
// The grid HTML is streamed by the server; this client boundary adds event handlers.

import { useState } from "react";
import { OmdbMovie } from "@/lib/omdb";
import MovieCard from "./MovieCard";
import MovieDetailModal from "./MovieDetailModal";

interface PopularGridClientProps {
  movies: OmdbMovie[];
}

export default function PopularGridClient({ movies }: PopularGridClientProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {movies.map((movie, i) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            delay={i * 40}
            onClick={() => setSelectedId(movie.imdbID)}
          />
        ))}
      </div>

      {selectedId && (
        <MovieDetailModal
          imdbId={selectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </>
  );
}
