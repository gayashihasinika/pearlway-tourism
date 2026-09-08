import { Link } from "react-router-dom";
import {
    ArrowRightIcon,
    CalendarDaysIcon,
    CheckIcon,
    MapPinIcon,
} from "@heroicons/react/24/outline";

function PackageCard({ packageData }) {
    return (
        <article className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

            {/* =========================================
                IMAGE
            ========================================== */}
            <div className="relative h-72 overflow-hidden">

                <img
                    src={packageData.image}
                    alt={`${packageData.name} tour package`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                {/* Category Badge */}
                <div className="absolute left-5 top-5">
                    <span className="rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                        {packageData.category}
                    </span>
                </div>

                {/* Duration */}
                <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-lg">

                    <CalendarDaysIcon className="h-4 w-4 text-green-700" />

                    <span className="text-sm font-bold text-gray-900">
                        {packageData.duration} Days
                    </span>
                </div>
            </div>

            {/* =========================================
                CONTENT
            ========================================== */}
            <div className="p-6">

                {/* Title */}
                <h3 className="text-2xl font-bold tracking-tight text-gray-900 transition-colors group-hover:text-green-700">
                    {packageData.name}
                </h3>

                {/* Description */}
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-600">
                    {packageData.shortDescription}
                </p>

                {/* Destinations */}
                <div className="mt-5">

                    <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-500">

                        <MapPinIcon className="h-4 w-4" />

                        Destinations
                    </div>

                    <div className="flex flex-wrap gap-2">

                        {packageData.destinations.slice(0, 4).map(
                            (destination) => (
                                <span
                                    key={destination}
                                    className="rounded-full bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-600 ring-1 ring-gray-100"
                                >
                                    {destination}
                                </span>
                            )
                        )}

                        {packageData.destinations.length > 4 && (
                            <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                                +{packageData.destinations.length - 4}
                            </span>
                        )}
                    </div>
                </div>

                {/* Highlights */}
                <div className="mt-5 space-y-2">

                    {packageData.highlights
                        .slice(0, 3)
                        .map((highlight) => (
                            <div
                                key={highlight}
                                className="flex items-center gap-2 text-sm text-gray-600"
                            >
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-50">
                                    <CheckIcon className="h-3 w-3 text-green-700" />
                                </span>

                                {highlight}
                            </div>
                        ))}
                </div>

                {/* Divider */}
                <div className="my-6 border-t border-gray-100" />

                {/* Bottom */}
                <div className="flex items-end justify-between gap-4">

                    <div>
                        <p className="text-xs text-gray-500">
                            From
                        </p>

                        <div className="mt-1 flex items-baseline gap-1">

                            <span className="text-2xl font-bold text-gray-900">
                                ${packageData.price}
                            </span>

                            <span className="text-xs text-gray-500">
                                / person
                            </span>
                        </div>
                    </div>

                    <Link
                        to={`/tour-packages/${packageData.slug}`}
                        className="group/link inline-flex items-center gap-1.5 rounded-full bg-green-700 px-4 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-green-800"
                    >
                        View package

                        <ArrowRightIcon
                            className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                        />
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default PackageCard;