import { Link } from "react-router-dom";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { packages } from "../data/packages";
import PackageCard from "../components/cards/PackageCard";

function TourPackages() {
    return (
        <div className="min-h-screen bg-[#fafaf7]">
            {/* Header */}
            <section className="bg-[#0F5132] px-5 pb-20 pt-32 text-white sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <p className="text-sm font-bold uppercase tracking-[0.18em] text-white/70">
                        Tour Packages
                    </p>

                    <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                        Your Sri Lanka journey starts here
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
                        Choose from carefully designed journeys covering
                        Sri Lanka's beaches, mountains, wildlife, culture and
                        unforgettable experiences.
                    </p>
                </div>
            </section>

            {/* Packages */}
            <section className="px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {packages.map((tourPackage) => (
                            <PackageCard
                                key={tourPackage.id}
                                packageData={tourPackage}
                            />
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="mt-16 overflow-hidden rounded-3xl bg-[#0F5132] px-6 py-12 text-center sm:px-10">
                        <h2 className="text-3xl font-bold text-white sm:text-4xl">
                            Want a trip designed for you?
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">
                            Tell us how long you have, what you love doing and
                            how you want to travel. Build your Sri Lanka trip
                            around your interests.
                        </p>

                        <Link
                            to="/plan-your-trip"
                            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#0F5132] transition hover:bg-gray-100"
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

export default TourPackages;