import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import DestinationCard from "./cards/DestinationCard";
import { destinations } from "../data/destinations";

function PopularDestinations() {
    return (
        <section
            id="destinations"
            className="bg-[#fafaf7] py-20 sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

                {/* =========================
                    SECTION HEADER
                ========================== */}
                <div className="mb-12 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">

                    <div className="max-w-2xl">

                        {/* Small Label */}
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-green-700 sm:text-sm">
                            Explore Sri Lanka
                        </p>

                        {/* Heading */}
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                            Places you'll
                            <span className="text-green-700">
                                {" "}never forget
                            </span>
                        </h2>

                        {/* Description */}
                        <p className="mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
                            From misty mountain towns to golden beaches and
                            ancient cities, discover the destinations that make
                            Sri Lanka unforgettable.
                        </p>
                    </div>

                    {/* View All */}
                    <Link
                        to="/destinations"
                        className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-green-700 px-5 py-3 text-sm font-semibold text-green-700 transition-all duration-300 hover:bg-green-700 hover:text-white md:self-auto"
                    >
                        View all destinations

                        <ArrowRightIcon
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>

                {/* =========================
                    DESTINATION GRID
                ========================== */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {destinations.slice(0, 6).map((destination) => (
                        <DestinationCard
                            key={destination.id}
                            destination={destination}
                        />
                    ))}

                </div>

                {/* =========================
                    FEATURED DESTINATIONS
                ========================== */}
                <div className="mt-6 grid gap-6 lg:grid-cols-2">

                    {destinations.slice(6, 8).map((destination) => (
                        <DestinationCard
                            key={destination.id}
                            destination={destination}
                        />
                    ))}

                </div>

            </div>
        </section>
    );
}

export default PopularDestinations;