import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

function ActivityCard({ activity }) {
    return (
        <article className="group relative overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

            {/* Image */}
            <div className="relative h-80 overflow-hidden">

                <img
                    src={activity.image}
                    alt={`${activity.title} in ${activity.location}, Sri Lanka`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                />

                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Category */}
                <div className="absolute left-5 top-5">
                    <span className="rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                        {activity.category}
                    </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">

                    <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/80">
                        {activity.location}
                    </p>

                    <h3 className="text-2xl font-bold text-white">
                        {activity.title}
                    </h3>
                </div>
            </div>

            {/* Description */}
            <div className="p-6">

                <p className="line-clamp-3 text-sm leading-6 text-gray-600">
                    {activity.description}
                </p>

                <Link
                    to={`/things-to-do/${activity.slug}`}
                    className="group/link mt-5 inline-flex items-center gap-2 text-sm font-bold text-green-700 transition-colors hover:text-green-900"
                >
                    Discover experience

                    <ArrowRightIcon
                        className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1"
                    />
                </Link>
            </div>
        </article>
    );
}

export default ActivityCard;