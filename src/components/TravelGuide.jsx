import { Link } from "react-router-dom";
import {
    ArrowRightIcon,
    BookOpenIcon,
} from "@heroicons/react/24/outline";

import TravelGuideCard from "./cards/TravelGuideCard";
import { travelGuideArticles } from "../data/travelGuide";

function TravelGuide() {
    const featuredArticles = travelGuideArticles.slice(0, 3);

    return (
        <section
            id="travel-guide"
            className="bg-white py-20 sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-12 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">

                    <div className="max-w-2xl">

                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-green-700">

                            <BookOpenIcon className="h-4 w-4" />

                            Travel guide
                        </div>

                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                            Travel smarter,
                            <span className="text-green-700">
                                {" "}travel better
                            </span>
                        </h2>

                        <p className="mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
                            Helpful guides, local insights and practical tips
                            to help you plan an unforgettable journey through
                            Sri Lanka.
                        </p>
                    </div>

                    <Link
                        to="/travel-guide"
                        className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-green-700 px-5 py-3 text-sm font-semibold text-green-700 transition-all duration-300 hover:bg-green-700 hover:text-white md:self-auto"
                    >
                        View all guides

                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>

                {/* Featured Articles */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {featuredArticles.map((article) => (
                        <TravelGuideCard
                            key={article.id}
                            article={article}
                        />
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#fafaf7] px-6 py-7 sm:flex-row sm:px-8">

                    <div>
                        <p className="font-bold text-gray-900">
                            Planning your first trip to Sri Lanka?
                        </p>

                        <p className="mt-1 text-sm text-gray-600">
                            Explore our complete travel guide for practical
                            advice and destination inspiration.
                        </p>
                    </div>

                    <Link
                        to="/travel-guide"
                        className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-green-700 px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-green-800"
                    >
                        Explore travel guides

                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default TravelGuide;