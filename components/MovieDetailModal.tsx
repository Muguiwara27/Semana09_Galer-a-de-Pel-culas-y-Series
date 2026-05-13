"use client";

// MovieDetailModal — CSR Client Component
// Directive: 'use client' — required because:
//   1. Uses useState for loading/data state
//   2. Uses useEffect to fetch detail data when imdbId changes
//   3. Handles DOM events (close on backdrop/key press)
//
// Strategy: CSR — Detail is fetched on demand when user clicks a card.
// Fetching on the server would require a separate route/page; the modal
// approach avoids navigation and keeps UX seamless.

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { OmdbDetail, getMovieById } from "@/lib/omdb";

interface MovieDetailModalProps {
  imdbId: string;
  onClose: () => void;
}

const STAR = "★";

function RatingBar({ value, max = 10 }: { value: number; max?: number }) {
  const pct = Math.min((value / max) * 100, 100);
  const color =
    value >= 7 ? "#22c55e" : value >= 5 ? "#f59e0b" : "#ef4444";
  return (
    <div className="w-full bg-gray-800 rounded-full h-1.5 overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{ width: `${pct}%`, background: color }}
      />
    </div>
  );
}

export default function MovieDetailModal({ imdbId, onClose }: MovieDetailModalProps) {
  const [movie, setMovie] = useState<OmdbDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fetch detail when imdbId changes
  useEffect(() => {
    setLoading(true);
    setError(false);
    setMovie(null);

    const fetchDetail = async () => {
      try {
        const data = await getMovieById(imdbId);
        if (!data) throw new Error("Not found");
        setMovie(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [imdbId]);

  // Close on Escape key
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  const rating = movie?.imdbRating ? parseFloat(movie.imdbRating) : 0;

  return (
    <div
      id="movie-detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal card */}
      <div className="modal-enter relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-gray-900 border border-gray-700/50 shadow-2xl">

        {/* Close button */}
        <button
          id="modal-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center rounded-full bg-gray-800 hover:bg-red-500/80 text-gray-400 hover:text-white transition-all duration-200 border border-gray-700"
          aria-label="Cerrar modal"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Loading skeleton */}
        {loading && (
          <div className="p-8 space-y-4">
            <div className="flex gap-6">
              <div className="skeleton w-44 h-64 rounded-xl flex-shrink-0" />
              <div className="flex-1 space-y-3">
                <div className="skeleton h-8 rounded-lg w-3/4" />
                <div className="skeleton h-4 rounded-lg w-1/3" />
                <div className="skeleton h-4 rounded-lg w-1/2" />
                <div className="skeleton h-20 rounded-lg w-full" />
              </div>
            </div>
          </div>
        )}

        {/* Error state */}
        {error && !loading && (
          <div className="p-12 text-center">
            <div className="text-5xl mb-4">🎬</div>
            <p className="text-gray-400">No se pudo cargar la información.</p>
            <button
              onClick={onClose}
              className="mt-4 text-amber-400 hover:text-amber-300 text-sm underline"
            >
              Cerrar
            </button>
          </div>
        )}

        {/* Content */}
        {movie && !loading && (
          <div className="fade-in">
            {/* Header with poster + info */}
            <div className="flex flex-col sm:flex-row gap-0">
              {/* Poster column */}
              <div className="relative sm:w-52 flex-shrink-0">
                {movie.Poster && movie.Poster !== "N/A" ? (
                  <Image
                    src={movie.Poster}
                    alt={`Poster de ${movie.Title}`}
                    width={208}
                    height={312}
                    unoptimized={true}
                    className="w-full sm:h-full object-cover sm:rounded-tl-2xl sm:rounded-bl-2xl rounded-t-2xl sm:rounded-t-none"
                    style={{ minHeight: "260px" }}
                  />
                ) : (
                  <div className="w-full h-64 sm:h-full bg-gray-800 rounded-tl-2xl rounded-bl-2xl flex items-center justify-center">
                    <svg className="w-16 h-16 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4" />
                    </svg>
                  </div>
                )}
                {/* Gradient on poster */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-gray-900 hidden sm:block" style={{ borderRadius: "0" }} />
              </div>

              {/* Info column */}
              <div className="flex-1 p-6 space-y-4">
                {/* Type badge + year */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    movie.Type === "movie" ? "badge-movie" : "badge-series"
                  }`}>
                    {movie.Type === "movie" ? "🎬 Película" : "📺 Serie"}
                  </span>
                  <span className="text-xs text-gray-500 bg-gray-800 px-2.5 py-1 rounded-full border border-gray-700">
                    {movie.Year}
                  </span>
                  {movie.Rated && movie.Rated !== "N/A" && (
                    <span className="text-xs text-gray-500 bg-gray-800 px-2.5 py-1 rounded-full border border-gray-700">
                      {movie.Rated}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h2 id="modal-title" className="text-2xl sm:text-3xl font-black text-white leading-tight">
                  {movie.Title}
                </h2>

                {/* IMDb Rating */}
                {movie.imdbRating && movie.imdbRating !== "N/A" && (
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="star-rating text-xl font-bold">{STAR}</span>
                      <span className="text-2xl font-bold text-white">{movie.imdbRating}</span>
                      <span className="text-gray-500 text-sm">/ 10</span>
                      <span className="text-gray-600 text-xs ml-1">({movie.imdbVotes} votos)</span>
                    </div>
                    <RatingBar value={rating} />
                  </div>
                )}

                {/* Meta pills */}
                <div className="flex flex-wrap gap-2">
                  {movie.Runtime && movie.Runtime !== "N/A" && (
                    <span className="flex items-center gap-1 text-xs text-gray-400 bg-gray-800/60 px-3 py-1 rounded-full border border-gray-700/50">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {movie.Runtime}
                    </span>
                  )}
                  {movie.totalSeasons && (
                    <span className="text-xs text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
                      {movie.totalSeasons} temporadas
                    </span>
                  )}
                </div>

                {/* Genre tags */}
                {movie.Genre && movie.Genre !== "N/A" && (
                  <div className="flex flex-wrap gap-2">
                    {movie.Genre.split(", ").map((g) => (
                      <span
                        key={g}
                        className="text-xs text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2.5 py-1 rounded-full"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Divider */}
            <div className="mx-6 h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />

            {/* Body details */}
            <div className="p-6 space-y-5">
              {/* Plot */}
              {movie.Plot && movie.Plot !== "N/A" && (
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-gray-500 mb-2 font-semibold">Sinopsis</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{movie.Plot}</p>
                </div>
              )}

              {/* Details grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Director", value: movie.Director },
                  { label: "Guión", value: movie.Writer },
                  { label: "Reparto", value: movie.Actors },
                  { label: "País", value: movie.Country },
                  { label: "Idioma", value: movie.Language },
                  { label: "Lanzamiento", value: movie.Released },
                ]
                  .filter((item) => item.value && item.value !== "N/A")
                  .map((item) => (
                    <div key={item.label} className="bg-gray-800/40 rounded-xl p-3 border border-gray-700/30">
                      <div className="text-xs text-gray-500 uppercase tracking-wide mb-1">{item.label}</div>
                      <div className="text-sm text-gray-200 leading-snug">{item.value}</div>
                    </div>
                  ))}
              </div>

              {/* Awards */}
              {movie.Awards && movie.Awards !== "N/A" && (
                <div className="flex items-start gap-3 bg-amber-400/5 border border-amber-400/20 rounded-xl p-4">
                  <span className="text-2xl flex-shrink-0">🏆</span>
                  <div>
                    <div className="text-xs text-amber-400 uppercase tracking-wide mb-1 font-semibold">Premios</div>
                    <p className="text-sm text-gray-300">{movie.Awards}</p>
                  </div>
                </div>
              )}

              {/* IMDb link */}
              <a
                href={`https://www.imdb.com/title/${movie.imdbID}/`}
                target="_blank"
                rel="noopener noreferrer"
                id="imdb-link"
                className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors duration-200 underline-offset-4 hover:underline"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14 3a1 1 0 011 1v.5H19a1 1 0 011 1V18a1 1 0 01-1 1H5a1 1 0 01-1-1V5.5a1 1 0 011-1h4V4a1 1 0 011-1h4zM9 7H6v10h3V7zm9 0h-3v10h3V7zm-4 0h-4v10h4V7z" />
                </svg>
                Ver en IMDb
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
