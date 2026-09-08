import { Link } from "react-router-dom";
import {
    ArrowRightIcon,
    MapPinIcon,
    StarIcon,
} from "@heroicons/react/24/solid";

function HotelCard({ hotel }) {
    return (
        <article className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

            {/* =========================================
                HOTEL IMAGE
            ========================================== */}
            <div className="relative h-64 overflow-hidden">

                <img
                    src={hotel.image}
                    alt={`${hotel.name} in ${hotel.location}, Sri Lanka`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                {/* Hotel Type */}
                <div className="absolute left-4 top-4">
                    <span className="rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                        {hotel.type}
                    </span>
                </div>

                {/* Rating */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-lg">

                    <StarIcon className="h-4 w-4 text-yellow-500" />

                    <span className="text-sm font-bold text-gray-900">
                        {hotel.rating}
                    </span>

                    <span className="text-xs text-gray-500">
                        ({hotel.reviews})
                    </span>
                </div>
            </div>

            {/* =========================================
                HOTEL INFORMATION
            ========================================== */}
            <div className="p-6">

                {/* Hotel Name */}
                <h3 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-green-700">
                    {hotel.name}
                </h3>

                {/* Location */}
                <div className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">

                    <MapPinIcon className="h-4 w-4 shrink-0" />

                    <span>{hotel.location}, Sri Lanka</span>
                </div>

                {/* Features */}
                <div className="mt-5 flex flex-wrap gap-2">

                    {hotel.features.map((feature) => (
                        <span
                            key={feature}
                            className="rounded-full bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-600 ring-1 ring-gray-100"
                        >
                            {feature}
                        </span>
                    ))}
                </div>

                {/* Divider */}
                <div className="my-5 border-t border-gray-100" />

                {/* Bottom */}
                <div className="flex items-end justify-between gap-4">

                    <div>
                        <p className="text-xs text-gray-500">
                            From
                        </p>

                        <div className="mt-0.5 flex items-baseline gap-1">

                            <span className="text-2xl font-bold text-gray-900">
                                {hotel.currency}
                                {hotel.price}
                            </span>

                            <span className="text-xs text-gray-500">
                                / night
                            </span>
                        </div>
                    </div>

                    {/* View Hotel */}
                    <Link
                        to={`/hotels/${hotel.slug}`}
                        className="group/link inline-flex items-center gap-1.5 text-sm font-bold text-green-700 transition-colors hover:text-green-900"
                    >
                        View hotel

                        <ArrowRightIcon
                            className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                        />
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default HotelCard;