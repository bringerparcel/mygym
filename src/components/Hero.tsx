import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-30">
        <div className="grid grid-cols-3 md:grid-cols-4 h-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="relative"
              style={{
                background: `hsl(${215 + i * 5}, ${40 + (i % 3) * 10}%, ${15 + (i % 4) * 5}%)`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/40 to-navy/80" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="text-accent font-bold text-xs sm:text-sm md:text-base tracking-widest uppercase mb-3 sm:mb-4">
          Limited Time Offer
        </p>
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold text-white leading-tight mb-4 sm:mb-6">
          Your Fitness Journey
          <br />
          <span className="text-accent">Starts Here</span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8 sm:mb-10">
          World-class equipment, expert trainers, and a supportive community.
          Join today starting at just $49/month.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full">
          <Link
            href="/join"
            className="w-full sm:w-auto px-8 py-4 bg-accent text-white font-bold text-base sm:text-lg rounded-full hover:bg-accent-hover transition-colors text-center"
          >
            Join Now
          </Link>
          <a
            href="#amenities"
            className="w-full sm:w-auto px-8 py-4 border-2 border-white/30 text-white font-semibold text-base sm:text-lg rounded-full hover:border-white/60 transition-colors text-center"
          >
            Explore Amenities
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
