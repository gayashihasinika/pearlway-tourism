import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

function DestinationCard({ destination }) {
    return (
        <article className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

            {/* =========================
                IMAGE
            ========================== */}
            <div className="relative h-80 overflow-hidden">

                <img
                    src={destination.image}
                    alt={`${destination.name}, Sri Lanka`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Category */}
                <div className="absolute left-5 top-5">
                    <span className="inline-flex rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm backdrop-blur-md">
                        {destination.category}
                    </span>
                </div>

                {/* Destination Name */}
                <div className="absolute bottom-5 left-5 right-5">
                    <h3 className="text-3xl font-bold tracking-tight text-white">
                        {destination.name}
                    </h3>
                </div>
            </div>

            {/* =========================
                CONTENT
            ========================== */}
            <div className="p-6">

                <p className="line-clamp-3 text-sm leading-6 text-gray-600">
                    {destination.description}
                </p>

                {/* Explore Link */}
                <Link
                    to={`/destinations/${destination.slug}`}
                    className="group/link mt-6 inline-flex items-center gap-2 text-sm font-bold text-green-700 transition-colors hover:text-green-900"
                >
                    Explore destination

                    <ArrowRightIcon
                        className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                    />
                </Link>
            </div>
        </article>
    );
}

export default DestinationCard;