import React, { useState, useEffect, useRef } from "react";
import sigiriya1 from "../assets/images/destinations/sigiriya/1.jpg";
import sigiriya2 from "../assets/images/destinations/sigiriya/2.jpg";
import sigiriya3 from "../assets/images/destinations/sigiriya/3.jpg";
import sigiriya4 from "../assets/images/destinations/sigiriya/4.jpg";
import sigiriya5 from "../assets/images/destinations/sigiriya/5.jpg";

import ella1 from "../assets/images/destinations/ella/1.jpg";
import ella2 from "../assets/images/destinations/ella/2.jpg";
import ella3 from "../assets/images/destinations/ella/3.jpg";
import ella4 from "../assets/images/destinations/ella/4.jpg";
import ella5 from "../assets/images/destinations/ella/5.jpg";

import anuradhapura1 from "../assets/images/destinations/anuradhapura/1.jpg";
import anuradhapura2 from "../assets/images/destinations/anuradhapura/2.jpg";
import anuradhapura3 from "../assets/images/destinations/anuradhapura/3.jpg";
import anuradhapura4 from "../assets/images/destinations/anuradhapura/4.jpg";
import anuradhapura5 from "../assets/images/destinations/anuradhapura/5.jpg";

import kandy1 from "../assets/images/destinations/kandy/1.jpg";
import kandy2 from "../assets/images/destinations/kandy/2.jpg";
import kandy3 from "../assets/images/destinations/kandy/3.jpg";
import kandy4 from "../assets/images/destinations/kandy/4.jpg";
import kandy5 from "../assets/images/destinations/kandy/5.jpg";

import galle1 from "../assets/images/destinations/galle/1.jpg";
import galle2 from "../assets/images/destinations/galle/2.jpg";
import galle3 from "../assets/images/destinations/galle/3.jpg";
import galle4 from "../assets/images/destinations/galle/4.jpg";
import galle5 from "../assets/images/destinations/galle/5.jpg";

import nuwaraEliya1 from "../assets/images/destinations/nuwaraeliya/1.jpg";
import nuwaraEliya2 from "../assets/images/destinations/nuwaraeliya/2.jpg";
import nuwaraEliya3 from "../assets/images/destinations/nuwaraeliya/3.jpg";
import nuwaraEliya4 from "../assets/images/destinations/nuwaraeliya/4.jpg";
import nuwaraEliya5 from "../assets/images/destinations/nuwaraeliya/5.jpg";

/* ---------------- DATA ---------------- */
const places = [
    {
        name: "Sigiriya",
        tag: "Ancient Rock Fortress",
        images: [sigiriya1, sigiriya2, sigiriya3, sigiriya4, sigiriya5],
    },
    {
        name: "Ella",
        tag: "Misty Hill Country",
        images: [ella1, ella2, ella3, ella4, ella5],
    },
    {
        name: "Anuradhapura",
        tag: "Ancient Sacred City",
        images: [anuradhapura1, anuradhapura2, anuradhapura3, anuradhapura4, anuradhapura5],
    },
    {
        name: "Kandy",
        tag: "Cultural Capital",
        images: [kandy1, kandy2, kandy3, kandy4, kandy5],
    },
    {
        name: "Galle",
        tag: "Colonial Seaside Town",
        images: [galle1, galle2, galle3, galle4, galle5],
    },
    {
        name: "Nuwara Eliya",
        tag: "Tea Country",
        images: [nuwaraEliya1, nuwaraEliya2, nuwaraEliya3, nuwaraEliya4, nuwaraEliya5],
    },
];

const SLIDE_DURATION = 3500; // ms between auto-advances

/* ---------------- CARD COMPONENT ---------------- */
function DestinationCard({ place }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const intervalRef = useRef(null);

    useEffect(() => {
        if (paused) return;

        intervalRef.current = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % place.images.length);
        }, SLIDE_DURATION);

        return () => clearInterval(intervalRef.current);
    }, [paused, place.images.length]);

    return (
        <div
            className="group relative aspect-[3/4] overflow-hidden rounded-2xl shadow-md shadow-blue-950/10"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            {/* IMAGES — cross-fade stack instead of an abrupt swap */}
            {place.images.map((img, i) => (
                <img
                    key={i}
                    src={img}
                    alt={`${place.name} ${i + 1}`}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${i === activeIndex ? "opacity-100" : "opacity-0"
                        } group-hover:scale-110 transition-transform`}
                />
            ))}

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/20 to-transparent pointer-events-none" />

            {/* PROGRESS DOTS (tap to jump, still works, but no longer required) */}
            <div className="absolute top-3 left-3 right-3 flex gap-1.5 z-10">
                {place.images.map((_, i) => (
                    <button
                        key={i}
                        onClick={(e) => {
                            e.stopPropagation();
                            setActiveIndex(i);
                        }}
                        aria-label={`Show photo ${i + 1} of ${place.name}`}
                        className="h-1 flex-1 rounded-full bg-white/30 overflow-hidden"
                    >
                        <span
                            className={`block h-full bg-white transition-all ${i === activeIndex ? "w-full" : i < activeIndex ? "w-full" : "w-0"
                                }`}
                            style={
                                i === activeIndex && !paused
                                    ? { animation: `fillbar ${SLIDE_DURATION}ms linear` }
                                    : undefined
                            }
                        />
                    </button>
                ))}
            </div>

            {/* TEXT */}
            <div className="absolute bottom-0 left-0 right-0 p-5 pointer-events-none">
                <p className="text-xs font-semibold tracking-[0.15em] text-blue-200 uppercase mb-1">
                    {place.tag}
                </p>
                <h3 className="text-xl font-serif font-bold text-white">{place.name}</h3>
            </div>
        </div>
    );
}

/* ---------------- MAIN COMPONENT ---------------- */
function Destinations() {
    return (
        <section id="destinations" className="relative bg-blue-50/50 py-20">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-12">
                    <span className="text-xs font-semibold tracking-[0.2em] text-blue-600 uppercase mb-3 block">
                        Where To Go
                    </span>

                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-blue-950">
                        Popular Destinations
                    </h2>

                    <p className="text-slate-600 max-w-md mx-auto mt-3">
                        From ancient fortresses to golden coastlines — six places our travelers love most.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {places.map((p) => (
                        <DestinationCard key={p.name} place={p} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Destinations;