import { Link } from "react-router-dom";
import { MagnifyingGlassIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import heroImage from "../assets/images/hero/sri-lanka-ella.jpg";

function Hero() {
    return (
        <section className="relative min-h-screen overflow-hidden">

            {/* =========================
                BACKGROUND IMAGE
            ========================== */}
           <div className="absolute inset-0">
    <img
        src={heroImage}
        alt="Scenic mountain landscape in Ella, Sri Lanka"
        className="h-full w-full object-cover"
    />

    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black/40" />

    {/* Bottom Gradient */}
    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
</div>

            {/* =========================
                HERO CONTENT
            ========================== */}
            <div className="relative z-10 flex min-h-screen items-center">

                <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-6 lg:px-8">

                    <div className="max-w-3xl">

                        {/* Small Label */}
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 backdrop-blur-md">
                            <span className="h-2 w-2 rounded-full bg-yellow-400" />

                            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white sm:text-sm">
                                Discover Sri Lanka
                            </span>
                        </div>

                        {/* Main Heading */}
                        <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
                            Your journey through
                            <span className="mt-2 block text-yellow-300">
                                the Pearl of the Indian Ocean
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="mt-6 max-w-2xl text-base leading-7 text-white/90 sm:text-lg sm:leading-8">
                            Explore breathtaking beaches, ancient cities,
                            misty mountains, incredible wildlife and
                            unforgettable experiences across Sri Lanka.
                        </p>

                        {/* =========================
                            BUTTONS
                        ========================== */}
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                            <Link
                                to="/destinations"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-green-700 px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-green-800 hover:shadow-xl"
                            >
                                Explore Destinations

                                <ArrowRightIcon className="h-5 w-5" />
                            </Link>

                            <Link
                                to="/plan-your-trip"
                                className="inline-flex items-center justify-center rounded-full border border-white/50 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-green-800"
                            >
                                Plan Your Trip
                            </Link>

                        </div>

                    </div>

                    {/* =========================
                        SEARCH BOX
                    ========================== */}
                    <div className="mt-12 max-w-4xl">

                        <div className="rounded-2xl border border-white/20 bg-white/95 p-2 shadow-2xl backdrop-blur-md">

                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">

                                {/* Search Icon */}
                                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 sm:flex">
                                    <MagnifyingGlassIcon className="h-6 w-6 text-green-700" />
                                </div>

                                {/* Search Input */}
                                <div className="flex-1 px-3 py-2 sm:px-2">
                                    <label
                                        htmlFor="destination-search"
                                        className="block text-xs font-medium text-gray-500"
                                    >
                                        Where do you want to go?
                                    </label>

                                    <input
                                        id="destination-search"
                                        type="text"
                                        placeholder="Search destinations, hotels or experiences..."
                                        className="mt-1 w-full border-0 bg-transparent p-0 text-sm font-medium text-gray-900 outline-none placeholder:text-gray-400 focus:ring-0"
                                    />
                                </div>

                                {/* Search Button */}
                                <button
                                    type="button"
                                    className="flex h-12 items-center justify-center rounded-xl bg-green-700 px-7 text-sm font-semibold text-white transition-colors duration-300 hover:bg-green-800"
                                >
                                    Search
                                </button>

                            </div>

                        </div>

                    </div>

                    {/* =========================
                        QUICK DESTINATIONS
                    ========================== */}
                    <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">

                        <span className="mr-1 text-white/70">
                            Popular:
                        </span>

                        <Link
                            to="/destinations/ella"
                            className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-white backdrop-blur-sm transition hover:bg-white hover:text-green-800"
                        >
                            Ella
                        </Link>

                        <Link
                            to="/destinations/sigiriya"
                            className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-white backdrop-blur-sm transition hover:bg-white hover:text-green-800"
                        >
                            Sigiriya
                        </Link>

                        <Link
                            to="/destinations/galle"
                            className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-white backdrop-blur-sm transition hover:bg-white hover:text-green-800"
                        >
                            Galle
                        </Link>

                        <Link
                            to="/destinations/mirissa"
                            className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-white backdrop-blur-sm transition hover:bg-white hover:text-green-800"
                        >
                            Mirissa
                        </Link>

                    </div>

                </div>
            </div>

            {/* =========================
                SCROLL INDICATOR
            ========================== */}
            <div className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center text-white/70 sm:flex">

                <span className="mb-2 text-[10px] font-medium uppercase tracking-[0.25em]">
                    Explore
                </span>

                <div className="flex h-9 w-6 items-start justify-center rounded-full border border-white/50 p-1">
                    <span className="h-2 w-1 rounded-full bg-white animate-bounce" />
                </div>

            </div>

        </section>
    );
}

export default Hero;