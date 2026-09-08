import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRightIcon,
    MapPinIcon,
    SparklesIcon,
} from "@heroicons/react/24/outline";

import { mapDestinations } from "../data/mapDestinations";

function SriLankaMap() {
    const [selectedDestination, setSelectedDestination] = useState(
        mapDestinations.find((destination) => destination.slug === "ella") ||
            mapDestinations[0]
    );

    return (
        <section
            id="map"
            className="overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div className="mx-auto max-w-3xl text-center">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-green-700">
                        <MapPinIcon className="h-4 w-4" />
                        Explore the island
                    </div>

                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                        Discover Sri Lanka,
                        <span className="text-green-700">
                            {" "}place by place
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
                        From misty mountains and ancient kingdoms to golden
                        beaches and wildlife-rich national parks, discover
                        unforgettable places across Sri Lanka.
                    </p>
                </div>

                {/* Main Explorer */}
                <div className="mt-14 overflow-hidden rounded-[2rem] bg-[#fafaf7] shadow-sm ring-1 ring-gray-100">

                    <div className="grid lg:grid-cols-[1fr_1fr]">

                        {/* Destination Visual */}
                        <div className="relative min-h-[500px] overflow-hidden bg-green-900 p-8 sm:p-10 lg:min-h-[620px] lg:p-12">

                            {/* Decorative Background */}
                            <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full border border-white/10" />
                            <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full border border-white/10" />

                            <div className="absolute right-12 top-16 h-3 w-3 rounded-full bg-white/40" />
                            <div className="absolute right-24 top-40 h-2 w-2 rounded-full bg-white/30" />
                            <div className="absolute left-20 top-28 h-2 w-2 rounded-full bg-white/30" />
                            <div className="absolute bottom-32 right-20 h-2 w-2 rounded-full bg-white/30" />

                            {/* Sri Lanka Inspired Shape */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="relative h-[390px] w-[250px] rotate-[8deg]">

                                    {/* Main island shape */}
                                    <div
                                        className="absolute inset-0 bg-white/10 shadow-2xl backdrop-blur-sm"
                                        style={{
                                            clipPath:
                                                "polygon(42% 0%, 62% 5%, 74% 13%, 80% 25%, 88% 35%, 84% 48%, 91% 58%, 82% 70%, 77% 83%, 67% 94%, 54% 100%, 45% 91%, 37% 82%, 29% 71%, 21% 61%, 25% 49%, 17% 38%, 23% 27%, 19% 17%, 29% 8%)",
                                        }}
                                    />

                                    {/* Inner highlight */}
                                    <div
                                        className="absolute inset-[12px] bg-white/[0.04]"
                                        style={{
                                            clipPath:
                                                "polygon(42% 0%, 62% 5%, 74% 13%, 80% 25%, 88% 35%, 84% 48%, 91% 58%, 82% 70%, 77% 83%, 67% 94%, 54% 100%, 45% 91%, 37% 82%, 29% 71%, 21% 61%, 25% 49%, 17% 38%, 23% 27%, 19% 17%, 29% 8%)",
                                        }}
                                    />

                                    {/* Destination Markers */}
                                    {mapDestinations.map((destination) => {
                                        const isSelected =
                                            selectedDestination?.slug ===
                                            destination.slug;

                                        return (
                                            <button
                                                key={destination.id}
                                                type="button"
                                                onClick={() =>
                                                    setSelectedDestination(
                                                        destination
                                                    )
                                                }
                                                aria-label={`Explore ${destination.name}`}
                                                className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                                                style={{
                                                    top: destination.position.top,
                                                    left: destination.position.left,
                                                }}
                                            >
                                                {/* Pulse */}
                                                {isSelected && (
                                                    <span className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-white/20" />
                                                )}

                                                {/* Marker */}
                                                <span
                                                    className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-white shadow-lg transition-all duration-300 ${
                                                        isSelected
                                                            ? "scale-125 bg-white"
                                                            : "bg-green-500 group-hover:scale-125 group-hover:bg-white"
                                                    }`}
                                                >
                                                    <span
                                                        className={`h-2.5 w-2.5 rounded-full ${
                                                            isSelected
                                                                ? "bg-green-700"
                                                                : "bg-white group-hover:bg-green-700"
                                                        }`}
                                                    />
                                                </span>

                                                {/* Destination Label */}
                                                <span
                                                    className={`absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1.5 text-[10px] font-bold shadow-lg transition-all duration-300 sm:text-xs ${
                                                        isSelected
                                                            ? "bg-white text-green-800"
                                                            : "bg-green-950/70 text-white opacity-80 group-hover:bg-white group-hover:text-green-800"
                                                    }`}
                                                >
                                                    {destination.name}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Bottom Text */}
                            <div className="absolute bottom-8 left-8 right-8 z-10 sm:bottom-10 sm:left-10 sm:right-10">
                                <div className="flex items-center gap-2 text-sm font-semibold text-white/70">
                                    <SparklesIcon className="h-4 w-4" />
                                    Your Sri Lanka journey starts here
                                </div>

                                <p className="mt-2 max-w-md text-sm leading-6 text-white/60">
                                    Select a destination to discover what makes
                                    each place special.
                                </p>
                            </div>
                        </div>

                        {/* Destination Information */}
                        <div className="flex flex-col p-7 sm:p-10 lg:p-12">

                            {/* Selected Destination */}
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-700">
                                    Selected destination
                                </p>

                                <div className="mt-3 flex items-start justify-between gap-4">
                                    <div>
                                        <h3 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                                            {selectedDestination?.name}
                                        </h3>

                                        <p className="mt-2 text-sm font-medium text-gray-500">
                                            {selectedDestination?.region}
                                        </p>
                                    </div>

                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-50">
                                        <MapPinIcon className="h-5 w-5 text-green-700" />
                                    </div>
                                </div>
                            </div>

                            {/* Description Card */}
                            <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 sm:p-7">
                                <p className="text-sm leading-7 text-gray-600">
                                    {selectedDestination?.description}
                                </p>

                                <Link
                                    to={`/destinations/${selectedDestination?.slug}`}
                                    className="group mt-6 inline-flex items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-green-800"
                                >
                                    Explore {selectedDestination?.name}

                                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                            </div>

                            {/* Destination List */}
                            <div className="mt-8">
                                <div className="mb-4 flex items-center justify-between">
                                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500">
                                        Popular destinations
                                    </p>

                                    <span className="text-xs font-medium text-gray-400">
                                        {mapDestinations.length} places
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                                    {mapDestinations.map((destination) => {
                                        const isSelected =
                                            selectedDestination?.slug ===
                                            destination.slug;

                                        return (
                                            <button
                                                key={destination.id}
                                                type="button"
                                                onClick={() =>
                                                    setSelectedDestination(
                                                        destination
                                                    )
                                                }
                                                className={`flex items-center gap-2 rounded-xl px-3 py-3 text-left text-sm font-semibold transition-all duration-200 ${
                                                    isSelected
                                                        ? "bg-green-700 text-white shadow-sm"
                                                        : "bg-gray-50 text-gray-600 hover:bg-green-50 hover:text-green-700"
                                                }`}
                                            >
                                                <MapPinIcon
                                                    className={`h-4 w-4 shrink-0 ${
                                                        isSelected
                                                            ? "text-white"
                                                            : "text-green-700"
                                                    }`}
                                                />

                                                <span className="truncate">
                                                    {destination.name}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#fafaf7] px-6 py-6 sm:flex-row sm:px-8">

                    <div>
                        <p className="font-bold text-gray-900">
                            Not sure where to start?
                        </p>

                        <p className="mt-1 text-sm text-gray-600">
                            Explore all destinations and find the places that
                            match your travel style.
                        </p>
                    </div>

                    <Link
                        to="/destinations"
                        className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-green-700 px-5 py-3 text-sm font-bold text-green-700 transition-all duration-300 hover:bg-green-700 hover:text-white"
                    >
                        View all destinations

                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default SriLankaMap;