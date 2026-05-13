// HeroSection — SSR Server Component (no 'use client')
// Rendered on the server; no interactivity needed here.

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden min-h-[420px] flex items-center"
      aria-label="Banner principal CineVault"
    >
      {/* Background art */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #0d0d1a 0%, #1a0a2e 30%, #0d1a2e 60%, #0a0a12 100%)",
        }}
      />

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-amber-400/10"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `pulse ${2 + (i % 3)}s ease-in-out infinite`,
              animationDelay: `${(i * 0.3) % 3}s`,
            }}
          />
        ))}
      </div>

      {/* Film strip decoration - left */}
      <div className="absolute left-0 top-0 bottom-0 w-12 flex flex-col opacity-10">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="flex-1 border-b border-r border-amber-400/40 mx-2 my-1 rounded-sm" />
        ))}
      </div>

      {/* Film strip decoration - right */}
      <div className="absolute right-0 top-0 bottom-0 w-12 flex flex-col opacity-10">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="flex-1 border-b border-l border-amber-400/40 mx-2 my-1 rounded-sm" />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 text-center w-full">
        {/* Logo icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #f59e0b, #ef4444)" }}>
            <svg className="w-9 h-9 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z" />
            </svg>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4">
          <span className="text-animated-gradient">CineVault</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
          Tu galería personal de{" "}
          <span className="text-amber-400 font-semibold">películas</span> y{" "}
          <span className="text-purple-400 font-semibold">series</span>.
          Explora, busca y descubre con datos de{" "}
          <span className="text-blue-400">OMDb</span>.
        </p>

        {/* Stats badges */}
        <div className="flex flex-wrap justify-center gap-4 mt-6">
          {[
            { icon: "🎬", label: "Películas", value: "500K+" },
            { icon: "📺", label: "Series", value: "100K+" },
            { icon: "⭐", label: "Ratings", value: "IMDb" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className={`glass rounded-xl px-5 py-3 flex items-center gap-3 border border-gray-700/50 hover:border-amber-400/50 transition-colors duration-300 cursor-default ${i % 2 === 0 ? 'animate-float' : 'animate-float-delayed'}`}
            >
              <span className="text-2xl">{stat.icon}</span>
              <div className="text-left">
                <div className="text-amber-400 font-bold text-sm">{stat.value}</div>
                <div className="text-gray-400 text-xs">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 flex justify-center">
          <div className="flex flex-col items-center gap-1 text-gray-600 text-xs">
            <span>Desplázate para explorar</span>
            <svg className="w-4 h-4 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
