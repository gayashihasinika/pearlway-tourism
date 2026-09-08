import { Link } from "react-router-dom";
import {
    ArrowRightIcon,
    ClockIcon,
} from "@heroicons/react/24/outline";

function TravelGuideCard({ article }) {
    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

            {/* Image */}
            <div className="relative h-64 overflow-hidden">

                <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Category */}
                <div className="absolute left-5 top-5">
                    <span className="rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-green-800 shadow-sm backdrop-blur-sm">
                        {article.category}
                    </span>
                </div>

                {/* Read Time */}
                <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-black/40 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md">
                    <ClockIcon className="h-4 w-4" />
                    {article.readTime}
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-6">

                <h3 className="text-2xl font-bold leading-tight tracking-tight text-gray-900 transition-colors duration-300 group-hover:text-green-700">
                    {article.title}
                </h3>

                <p className="mt-4 line-clamp-3 text-sm leading-6 text-gray-600">
                    {article.excerpt}
                </p>

                <div className="mt-auto pt-6">

                    <div className="mb-5 border-t border-gray-100" />

                    <Link
                        to={`/travel-guide/${article.slug}`}
                        className="group/link inline-flex items-center gap-2 text-sm font-bold text-green-700 transition-colors hover:text-green-900"
                    >
                        Read travel guide

                        <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default TravelGuideCard;