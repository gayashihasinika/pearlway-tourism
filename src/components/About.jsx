import React from "react";

const stats = [
    { label: "Years of Experience", value: "12+" },
    { label: "Happy Travelers", value: "8,500+" },
    { label: "Destinations Covered", value: "40+" },
    { label: "Tours Completed", value: "2,300+" },
];

function About() {
    return (
        <section id="about" className="relative overflow-hidden bg-white py-20">
            {/* soft decorative background */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-blue-50 blur-3xl" />

            <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
                {/* Left: copy */}
                <div>
                    <span className="inline-block text-xs font-semibold tracking-[0.2em] text-blue-600 uppercase mb-3">
                        Our Story
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-blue-950 leading-tight mb-6">
                        Discover Sri Lanka <br className="hidden md:block" />
                        with people who <span className="text-blue-600">know it best</span>
                    </h2>
                    <p className="text-slate-600 leading-relaxed mb-6 max-w-xl">
                        Pearlway Tours is a trusted travel company in Sri Lanka offering
                        private tours, airport transfers, and custom travel experiences.
                        We ensure comfort, safety, and unforgettable journeys — from the
                        misty hills of Ella to the golden coastline of Mirissa.
                    </p>

                    <ul className="space-y-3 mb-8">
                        {["Licensed & insured drivers", "24/7 on-trip support", "Tailor-made itineraries"].map(
                            (item) => (
                                <li key={item} className="flex items-center gap-3 text-slate-700">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600">
                                        <svg
                                            viewBox="0 0 24 24"
                                            className="h-3 w-3 text-white"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="3"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </span>
                                    {item}
                                </li>
                            )
                        )}
                    </ul>

                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700"
                    >
                        Plan your trip
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </a>
                </div>

                {/* Right: stats card with wave motif */}
                <div className="relative rounded-3xl bg-blue-950 p-8 text-white overflow-hidden">
                    <svg
                        className="absolute inset-x-0 bottom-0 w-full text-blue-900/60"
                        viewBox="0 0 400 80"
                        preserveAspectRatio="none"
                    >
                        <path d="M0 40 C 100 80, 300 0, 400 40 L400 80 L0 80 Z" fill="currentColor" />
                    </svg>

                    <p className="relative text-sm uppercase tracking-[0.2em] text-blue-300 mb-1">
                        Pearl of the Indian Ocean
                    </p>
                    <p className="relative text-2xl font-serif font-semibold mb-8">Since 2013</p>

                    <div className="relative grid grid-cols-2 gap-6">
                        {stats.map((s) => (
                            <div key={s.label}>
                                <p className="text-3xl font-bold text-white">{s.value}</p>
                                <p className="text-sm text-blue-200">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;