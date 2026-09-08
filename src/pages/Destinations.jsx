import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { destinations } from "../data/destinations";

function Destinations() {
    return (
        <div className="min-h-screen bg-[#fafaf7]">
            <section className="bg-[#0F5132] px-5 pb-20 pt-32 text-white sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/70">
                        Explore Sri Lanka
                    </p>

                    <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                        Discover places you'll never forget
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
                        From misty mountains and ancient cities to tropical
                        beaches and incredible wildlife, explore the best
                        destinations across Sri Lanka.
                    </p>
                </div>
            </section>

            <section className="px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {destinations.map((destination) => (
                            <article
                                key={destination.id}
                                className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="relative h-72 overflow-hidden">
                                    <img
                                        src={destination.image}
                                        alt={destination.name}
                                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                        loading="lazy"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <span className="inline-flex rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                                            {destination.category}
                                        </span>

                                        <h2 className="mt-3 text-2xl font-bold text-white">
                                            {destination.name}
                                        </h2>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <p className="text-sm leading-6 text-gray-600">
                                        {destination.description}
                                    </p>

                                    <Link
                                        to={`/destinations/${destination.slug}`}
                                        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-green-700 transition hover:text-green-900"
                                    >
                                        Explore destination
                                        <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Destinations;