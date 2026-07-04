import React from "react";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-blue-950 pt-24 pb-16"
    >
      {/* Background photo, right-weighted so text has breathing room on the left */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
          alt="Sri Lanka coastline"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-950/80 to-blue-950/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-transparent to-transparent" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center w-full">
        {/* Left: copy */}
        <div className="text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.15em] text-blue-200 uppercase backdrop-blur-sm mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            Pearl of the Indian Ocean
          </span>

          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white leading-[1.05] mb-6">
            Explore Sri Lanka,
            <br />
            <span className="text-blue-300">without the guesswork</span>
          </h1>

          <p className="text-blue-100 text-lg max-w-md mb-8 leading-relaxed">
            Private tours, airport transfers, and custom itineraries — safe,
            comfortable, and built around how you actually want to travel.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:bg-blue-400"
            >
              Book Your Tour
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
            
              href="#destinations"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              See Destinations
            </a>
          </div>
        </div>

        {/* Right: floating stat card, anchors the photo without covering it entirely */}
        <div className="hidden md:flex justify-end">
          <div className="w-64 rounded-3xl bg-white/95 backdrop-blur-sm p-6 shadow-2xl shadow-blue-950/40">
            <p className="text-xs font-semibold tracking-[0.2em] text-blue-500 uppercase mb-4">
              Trusted since 2013
            </p>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-blue-50 pb-3">
                <span className="text-sm text-slate-500">Happy Travelers</span>
                <span className="text-lg font-bold text-blue-950">8,500+</span>
              </div>
              <div className="flex items-center justify-between border-b border-blue-50 pb-3">
                <span className="text-sm text-slate-500">Destinations</span>
                <span className="text-lg font-bold text-blue-950">40+</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Rating</span>
                <span className="flex items-center gap-1 text-lg font-bold text-blue-950">
                  4.9
                  <svg viewBox="0 0 20 20" className="h-4 w-4 text-blue-400" fill="currentColor">
                    <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1 1 5.8L10 14.9l-5.21 2.74 1-5.8-4.21-4.1 5.82-.85z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-blue-200">
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <svg viewBox="0 0 24 24" className="h-4 w-4 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}

export default Hero;