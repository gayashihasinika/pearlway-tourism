import React, { useState } from "react";

const images = [
  "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
  "https://images.unsplash.com/photo-1528127269322-539801943592",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
];

// Varied heights create a masonry rhythm instead of a flat uniform grid
const spans = ["row-span-2", "row-span-1", "row-span-1", "row-span-1", "row-span-2", "row-span-1"];

function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <section id="gallery" className="bg-blue-50/50 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] text-blue-600 uppercase mb-3">
            Moments Captured
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-blue-950">
            Travel Gallery
          </h2>
          <p className="text-slate-600 max-w-md mx-auto mt-3">
            A glimpse of the journeys our travelers have taken with us.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 auto-rows-[160px] md:auto-rows-[180px] gap-4">
          {images.map((img, i) => (
            <button
              key={img}
              onClick={() => setActive(img)}
              className={`group relative overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${spans[i]}`}
            >
              <img
                src={img}
                alt={`Pearlway Tours travel photo ${i + 1}`}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-blue-950/0 transition group-hover:bg-blue-950/30" />
              <span className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-blue-700">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                  </svg>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active && (
        <div
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/90 p-6"
        >
          <button
            onClick={() => setActive(null)}
            aria-label="Close"
            className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={active}
            alt="Expanded travel photo"
            className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}

export default Gallery;