import { OmdbMovie } from "@/lib/omdb";
import Image from "next/image";

interface MovieCardProps {
  movie: OmdbMovie;
  onClick?: () => void;
  delay?: number;
}

const TYPE_LABELS: Record<string, string> = {
  movie: "Película",
  series: "Serie",
  episode: "Episodio",
};

export default function MovieCard({ movie, onClick, delay = 0 }: MovieCardProps) {
  const hasPoster = movie.Poster && movie.Poster !== "N/A";
  const badgeClass =
    movie.Type === "movie"
      ? "badge-movie"
      : movie.Type === "series"
      ? "badge-series"
      : "badge-episode";

  return (
    <button
      id={`card-${movie.imdbID}`}
      onClick={onClick}
      className="card-glow card-appear group relative flex flex-col rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 hover:border-amber-500/50 cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-amber-500/60 w-full"
      style={{ animationDelay: `${delay}ms`, animationFillMode: "backwards" }}
      aria-label={`Ver detalles de ${movie.Title}`}
    >
      {/* Poster */}
      <div className="relative w-full aspect-[2/3] bg-gray-800 overflow-hidden flex-shrink-0">
        {hasPoster ? (
          <Image
            src={movie.Poster}
            alt={`Poster de ${movie.Title}`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            unoptimized={true}
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3">
            <svg
              className="w-14 h-14 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
              />
            </svg>
            <span className="text-gray-500 text-xs">Sin poster</span>
          </div>
        )}

        {/* Gradient overlay on poster */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60" />

        {/* Type badge */}
        <span
          className={`absolute top-2 left-2 text-xs font-semibold px-2 py-0.5 rounded-full ${badgeClass}`}
        >
          {TYPE_LABELS[movie.Type] ?? movie.Type}
        </span>

        {/* Hover overlay with glare and play button */}
        <div className="absolute inset-0 bg-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center overflow-hidden">
          {/* Glare effect */}
          <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[1.5s] ease-in-out bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg]" />
          
          {/* Play/Detail button */}
          <div className="relative flex flex-col items-center gap-2 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-gray-950 shadow-lg shadow-amber-500/50">
              <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <span className="text-amber-500 font-bold text-sm drop-shadow-md">
              Ver detalles
            </span>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col gap-1 flex-1">
        <h3 className="font-semibold text-gray-100 text-sm leading-snug line-clamp-2 group-hover:text-amber-400 transition-colors duration-200">
          {movie.Title}
        </h3>
        <span className="text-xs text-gray-500">{movie.Year}</span>
      </div>
    </button>
  );
}
