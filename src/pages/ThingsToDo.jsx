import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { activities } from "../data/activities";
import ActivityCard from "../components/cards/ActivityCard";

function ThingsToDo() {
    return (
        <div className="min-h-screen bg-[#fafaf7]">
            {/* Page Header */}
            <section className="bg-[#0F5132] px-5 pb-20 pt-32 text-white sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/70">
                        Things to do
                    </p>

                    <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                        Experience more of Sri Lanka
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
                        Discover unforgettable experiences, from wildlife
                        safaris and mountain adventures to beaches, culture,
                        food and tea country.
                    </p>
                </div>
            </section>

            {/* Activities */}
            <section className="px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {activities.map((activity) => (
                            <ActivityCard
                                key={activity.id}
                                activity={activity}
                            />
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <Link
                            to="/plan-your-trip"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F5132] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#083B26]"
                        >
                            Plan your trip
                            <ArrowRightIcon className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default ThingsToDo;