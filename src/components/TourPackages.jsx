import { Link } from "react-router-dom";
import {
    ArrowRightIcon,
    BriefcaseIcon,
} from "@heroicons/react/24/outline";

import PackageCard from "./cards/PackageCard";
import { packages } from "../data/packages";

function TourPackages() {
    return (
        <section
            id="tour-packages"
            className="bg-white py-20 sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

                {/* =========================================
                    SECTION HEADER
                ========================================== */}
                <div className="mb-12 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">

                    <div className="max-w-2xl">

                        {/* Label */}
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-green-700">

                            <BriefcaseIcon className="h-4 w-4" />

                            Curated journeys
                        </div>

                        {/* Heading */}
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                            Travel more.
                            <span className="text-green-700">
                                {" "}Plan less.
                            </span>
                        </h2>

                        {/* Description */}
                        <p className="mt-5 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
                            Explore our carefully planned Sri Lanka journeys,
                            created to help you experience more while spending
                            less time worrying about the details.
                        </p>
                    </div>

                    {/* View All */}
                    <Link
                        to="/tour-packages"
                        className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-green-700 px-5 py-3 text-sm font-semibold text-green-700 transition-all duration-300 hover:bg-green-700 hover:text-white md:self-auto"
                    >
                        View all packages

                        <ArrowRightIcon
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>

                {/* =========================================
                    PACKAGE GRID
                ========================================== */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {packages.map((packageData) => (
                        <PackageCard
                            key={packageData.id}
                            packageData={packageData}
                        />
                    ))}

                </div>

                {/* =========================================
                    CUSTOM TRIP CTA
                ========================================== */}
                <div className="mt-14 overflow-hidden rounded-3xl bg-[#0F5132]">

                    <div className="flex flex-col items-start justify-between gap-8 p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12">

                        <div className="max-w-2xl">

                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                                Want something different?
                            </p>

                            <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                                Create your own Sri Lanka journey
                            </h3>

                            <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
                                Choose your destinations, travel style,
                                activities and number of days. Build a trip
                                that feels completely yours.
                            </p>
                        </div>

                        <Link
                            to="/plan-your-trip"
                            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-green-800 transition-all duration-300 hover:bg-gray-100"
                        >
                            Plan my trip

                            <ArrowRightIcon
                                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default TourPackages;