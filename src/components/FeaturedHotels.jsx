import { Link } from "react-router-dom";
import {
    ArrowRightIcon,
    BuildingOffice2Icon,
} from "@heroicons/react/24/outline";

import HotelCard from "./cards/HotelCard";
import { hotels } from "../data/hotels";

function FeaturedHotels() {
    return (
        <section
            id="hotels"
            className="bg-[#fafaf7] py-20 sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

                {/* =========================================
                    SECTION HEADER
                ========================================== */}
                <div className="mb-12 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">

                    <div className="max-w-2xl">

                        {/* Label */}
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-green-700">

                            <BuildingOffice2Icon className="h-4 w-4" />

                            Stay in Sri Lanka
                        </div>

                        {/* Heading */}
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                            Find your perfect
                            <span className="text-green-700">
                                {" "}stay
                            </span>
                        </h2>

                        {/* Description */}
                        <p className="mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
                            From peaceful mountain retreats to beachfront
                            resorts, discover comfortable places to stay
                            throughout Sri Lanka.
                        </p>
                    </div>

                    {/* View All */}
                    <Link
                        to="/hotels"
                        className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-green-700 px-5 py-3 text-sm font-semibold text-green-700 transition-all duration-300 hover:bg-green-700 hover:text-white md:self-auto"
                    >
                        View all stays

                        <ArrowRightIcon
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>

                {/* =========================================
                    HOTEL GRID
                ========================================== */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {hotels.map((hotel) => (
                        <HotelCard
                            key={hotel.id}
                            hotel={hotel}
                        />
                    ))}

                </div>

                {/* =========================================
                    BOTTOM CTA
                ========================================== */}
                <div className="mt-12 text-center">

                    <Link
                        to="/hotels"
                        className="group inline-flex items-center gap-2 text-sm font-bold text-green-700 transition-colors hover:text-green-900"
                    >
                        Explore more hotels and stays

                        <ArrowRightIcon
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default FeaturedHotels;