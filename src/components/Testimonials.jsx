import React, { useState } from "react";

const reviews = [
  {
    name: "John Smith",
    origin: "United Kingdom",
    text: "Amazing service! Very comfortable tour in Sri Lanka. The driver knew all the best spots and made sure we never felt rushed.",
    rating: 5,
  },
  {
    name: "Emma Lee",
    origin: "Australia",
    text: "Friendly driver and clean vehicle. Highly recommended for anyone visiting Sri Lanka for the first time!",
    rating: 5,
  },
  {
    name: "David Brown",
    origin: "Canada",
    text: "Best travel experience I've had in Sri Lanka! Everything was organized perfectly, from pickup to drop-off.",
    rating: 5,
  },
];

function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((index + 1) % reviews.length);
  const prev = () => setIndex((index - 1 + reviews.length) % reviews.length);

  const current = reviews[index];

  return (
    <section className="relative overflow-hidden bg-white py-20">
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-50" />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <span className="inline-block text-xs font-semibold tracking-[0.2em] text-blue-600 uppercase mb-3">
          What Travelers Say
        </span>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-blue-950 mb-12">
          Testimonials
        </h2>

        <div className="relative rounded-3xl bg-blue-950 px-8 py-12 md:px-14 md:py-14 shadow-2xl shadow-blue-950/30">
          <svg
            viewBox="0 0 40 32"
            className="mx-auto h-10 w-10 text-blue-500 mb-6"
            fill="currentColor"
          >
            <path d="M0 20.8C0 13.3 5.3 6.9 13.1 4L15 8.4C10.6 10.3 8 13.4 8 17.1c.6-.3 1.4-.4 2.2-.4 3.5 0 6.2 2.6 6.2 6.1 0 3.6-2.9 6.2-6.6 6.2C4.9 29 0 25.5 0 20.8zm22 0C22 13.3 27.3 6.9 35.1 4L37 8.4c-4.4 1.9-7 5-7 8.7.6-.3 1.4-.4 2.2-.4 3.5 0 6.2 2.6 6.2 6.1 0 3.6-2.9 6.2-6.6 6.2-5-.0-9.8-3.5-9.8-8.2z" />
          </svg>

          <div className="flex justify-center gap-1 mb-5">
            {Array.from({ length: current.rating }).map((_, i) => (
              <svg key={i} viewBox="0 0 20 20" className="h-4 w-4 text-blue-400" fill="currentColor">
                <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1 1 5.8L10 14.9l-5.21 2.74 1-5.8-4.21-4.1 5.82-.85z" />
              </svg>
            ))}
          </div>

          <p className="text-lg md:text-xl text-blue-50 leading-relaxed mb-8">
            "{current.text}"
          </p>

          <h4 className="font-serif font-bold text-white text-lg">{current.name}</h4>
          <p className="text-sm text-blue-300">{current.origin}</p>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-8">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-200 text-blue-700 transition hover:bg-blue-50"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-blue-600" : "w-2 bg-blue-200"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-200 text-blue-700 transition hover:bg-blue-50"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;