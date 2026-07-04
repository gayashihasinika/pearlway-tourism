import { useState } from "react";
import wagon1 from "../assets/images/wagonr/1.jpeg";
import wagon2 from "../assets/images/wagonr/2.jpeg";
import wagon3 from "../assets/images/wagonr/3.jpeg";
import wagon4 from "../assets/images/wagonr/4.jpeg";
import wagon5 from "../assets/images/wagonr/5.jpeg";
import wagon6 from "../assets/images/wagonr/6.jpeg";
import wagon7 from "../assets/images/wagonr/7.jpeg";
import wagon8 from "../assets/images/wagonr/8.jpeg";
import wagon9 from "../assets/images/wagonr/9.jpeg";
import wagon10 from "../assets/images/wagonr/10.jpeg";

import vezel1 from "../assets/images/vezel/1.jpeg";
import vezel2 from "../assets/images/vezel/2.jpeg";

const FALLBACK =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23eff6ff'/%3E%3Cpath d='M150 190l30-38 22 26 28-36 40 48z' fill='%23bfdbfe'/%3E%3Ccircle cx='140' cy='120' r='18' fill='%23bfdbfe'/%3E%3C/svg%3E";

const vehicles = [
  {
    name: "Suzuki Wagon R",
    type: "Car",
    seats: 3,
    tag: "Perfect for city travel",
    images: [wagon1, wagon2, wagon3, wagon4, wagon5, wagon6, wagon7, wagon8, wagon9, wagon10],
  },
  {
    name: "Honda Vezel",
    type: "SUV",
    seats: 5,
    tag: "Comfort for long trips",
    images: [vezel1, vezel2],
  },
];

function handleImgError(e) {
  e.currentTarget.onerror = null;
  e.currentTarget.src = FALLBACK;
}

function Fleet() {
  const [activeImage, setActiveImage] = useState({});

  return (
    <section id="fleet" className="bg-white py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <span className="text-blue-600 text-xs tracking-[0.2em] uppercase font-semibold">
            Travel In Comfort
          </span>

          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-blue-950 mt-2">
            Our Fleet
          </h2>

          <p className="text-slate-600 mt-3 max-w-md mx-auto px-4">
            Clean, comfortable and reliable vehicles with professional drivers.
          </p>
        </div>

        {/* Vehicles */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {vehicles.map((v, index) => {
            const current = activeImage[index] ?? 0;
            return (
              <div
                key={v.name}
                className="rounded-2xl border border-blue-100 overflow-hidden shadow-sm transition hover:shadow-xl hover:shadow-blue-100"
              >
                {/* MAIN IMAGE */}
                <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-blue-50">
                  <img
                    src={v.images[current]}
                    onError={handleImgError}
                    alt={`${v.name} photo ${current + 1}`}
                    className="w-full h-full object-cover"
                  />

                  <span className="absolute top-3 left-3 bg-white/95 px-3 py-1 text-xs font-semibold text-blue-700 rounded-full shadow-sm">
                    {v.type}
                  </span>

                  <span className="absolute bottom-3 right-3 bg-blue-950/70 text-white text-xs px-2.5 py-1 rounded-full">
                    {current + 1} / {v.images.length}
                  </span>
                </div>

                {/* THUMBNAILS - horizontally scrollable, no overflow on mobile */}
                <div className="flex gap-2 p-3 overflow-x-auto scrollbar-thin">
                  {v.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage({ ...activeImage, [index]: i })}
                      className={`shrink-0 rounded-lg overflow-hidden border-2 transition ${
                        current === i
                          ? "border-blue-600 ring-2 ring-blue-200"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        onError={handleImgError}
                        alt={`${v.name} thumbnail ${i + 1}`}
                        className="w-14 h-14 sm:w-16 sm:h-16 object-cover"
                      />
                    </button>
                  ))}
                </div>

                {/* INFO */}
                <div className="p-5 border-t border-blue-50">
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-blue-950">
                    {v.name}
                  </h3>

                  <p className="text-slate-500 text-sm mt-1">{v.tag}</p>

                  <div className="mt-3 flex items-center gap-2 text-blue-700">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m5-4a4 4 0 100-8 4 4 0 000 8zm6 4a4 4 0 00-8 0"
                      />
                    </svg>
                    <span className="text-sm font-medium">Seats {v.seats}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Fleet;