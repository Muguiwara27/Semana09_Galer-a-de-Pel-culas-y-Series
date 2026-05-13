// Home Page — SSR Server Component (no 'use client')
//
// Rendering Strategy: SSR (Server-Side Rendering)
// ─────────────────────────────────────────────────
// • This is an `async` React Server Component — it runs exclusively on the server.
// • `getPopularMovies()` is called at request time with `await`, before any HTML is sent.
// • The browser receives fully pre-rendered HTML — no JavaScript is needed to see
//   the popular movies grid on first load. This is ideal for:
//     - SEO (search engines index the full content)
//     - Performance (no layout shift / spinner on first paint)
//     - Shared/cached catalog content that doesn't depend on the logged-in user
//
// The `<SearchSection>` component embedded below is a Client Component ('use client')
// — it renders interactively in the browser for real-time search.

import { getPopularMovies } from "@/lib/omdb";
import HeroSection from "@/components/HeroSection";
import PopularMoviesGrid from "@/components/PopularMoviesGrid";
import SearchSection from "@/components/SearchSection";

export default async function HomePage() {
  // Fetch popular movies on the SERVER — data is ready before HTML is sent
  const popularMovies = await getPopularMovies();

  return (
    <main className="min-h-screen">
      {/* ── HERO (SSR) ── */}
      <HeroSection />

      {/* ── DIVIDER ── */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent" />

      {/* ── POPULAR MOVIES (SSR grid + CSR click handlers) ── */}
      <PopularMoviesGrid movies={popularMovies} />

      {/* ── DIVIDER ── */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent mx-6" />

      {/* ── SEARCH (CSR) ── */}
      <SearchSection />

      {/* ── FOOTER ── */}
      <footer className="border-t border-gray-800 py-8 text-center mt-8">
        <p className="text-gray-600 text-sm">
          Datos provistos por{" "}
          <a
            href="https://www.omdbapi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 hover:text-amber-300 transition-colors duration-200"
          >
            OMDb API
          </a>
          {" "}·{" "}
          <span className="text-gray-700">CineVault © 2025</span>
        </p>
        <p className="text-gray-700 text-xs mt-2">
          Actividad Integradora — Aplicaciones Web Avanzado
        </p>
      </footer>
    </main>
  );
}
