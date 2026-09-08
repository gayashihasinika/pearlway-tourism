import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { hotels } from "../data/hotels";
import HotelCard from "./cards/HotelCard";

function Hotels() {
    return (
        <section className="bg-white py-20 sm:py-24 lg:py-28">
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-2xl">
                        <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-green-700">
                            Stay in Sri Lanka
                        </p>

                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                            Find your perfect stay
                        </h2>

                        <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
                            From peaceful mountain retreats to beachfront
                            escapes, discover comfortable places to stay
                            throughout Sri Lanka.
                        </p>
                    </div>

                    <Link
                        to="/hotels"
                        className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-green-700 transition hover:text-green-900"
                    >
                        View all hotels
                        <ArrowRightIcon className="h-4 w-4" />
                    </Link>
                </div>

                {/* Hotels */}
                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {hotels.slice(0, 6).map((hotel) => (
                        <HotelCard key={hotel.id} hotel={hotel} />
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-12 text-center">
                    <Link
                        to="/hotels"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F5132] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#083B26]"
                    >
                        Explore all hotels
                        <ArrowRightIcon className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default Hotels;