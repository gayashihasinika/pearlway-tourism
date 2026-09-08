import { Link } from "react-router-dom";
import {
    ArrowRightIcon,
    SparklesIcon,
} from "@heroicons/react/24/outline";

import ActivityCard from "./cards/ActivityCard";
import { activities } from "../data/activities";

function ThingsToDo() {
    return (
        <section
            id="things-to-do"
            className="bg-white py-20 sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

                {/* =========================================
                    SECTION HEADER
                ========================================== */}
                <div className="mb-12 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">

                    <div className="max-w-2xl">

                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-green-700">
                            <SparklesIcon className="h-4 w-4" />
                            Things to do
                        </div>

                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                            Experience
                            <span className="text-green-700">
                                {" "}Sri Lanka
                            </span>
                        </h2>

                        <p className="mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
                            Sri Lanka is more than beautiful places. Discover
                            unforgettable experiences, from wildlife safaris
                            and mountain adventures to beaches, culture and
                            incredible food.
                        </p>
                    </div>

                    {/* View All */}
                    <Link
                        to="/things-to-do"
                        className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-green-700 px-5 py-3 text-sm font-semibold text-green-700 transition-all duration-300 hover:bg-green-700 hover:text-white md:self-auto"
                    >
                        View all experiences

                        <ArrowRightIcon
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>

                {/* =========================================
                    CATEGORY NAVIGATION
                ========================================== */}
                <div className="mb-10 flex gap-3 overflow-x-auto pb-2">

                    {[
                        "All",
                        "Wildlife",
                        "Adventure",
                        "Beaches",
                        "Culture",
                        "Food",
                        "Nature",
                    ].map((category, index) => (
                        <button
                            key={category}
                            type="button"
                            className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                                index === 0
                                    ? "bg-green-700 text-white shadow-md"
                                    : "bg-gray-100 text-gray-700 hover:bg-green-50 hover:text-green-700"
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* =========================================
                    ACTIVITY GRID
                ========================================== */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {activities.map((activity) => (
                        <ActivityCard
                            key={activity.id}
                            activity={activity}
                        />
                    ))}

                </div>

                {/* =========================================
                    BOTTOM CTA
                ========================================== */}
                <div className="mt-12 text-center">

                    <Link
                        to="/things-to-do"
                        className="group inline-flex items-center gap-2 text-sm font-bold text-green-700 hover:text-green-900"
                    >
                        Explore all things to do

                        <ArrowRightIcon
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default ThingsToDo;