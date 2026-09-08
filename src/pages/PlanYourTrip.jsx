import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowLeftIcon,
    ArrowRightIcon,
    CheckIcon,
    MapPinIcon,
    SparklesIcon,
} from "@heroicons/react/24/outline";

import {
    tripDurations,
    travelInterests,
    travelStyles,
    destinationRecommendations,
} from "../data/tripPlanner";

function PlanYourTrip() {
    const [step, setStep] = useState(1);

    const [duration, setDuration] = useState("");

    const [interests, setInterests] = useState([]);

    const [travelStyle, setTravelStyle] = useState("");

    const [tripGenerated, setTripGenerated] = useState(false);

    const selectedDuration = tripDurations.find(
        (item) => item.id === duration
    );

    const selectedStyle = travelStyles.find(
        (item) => item.id === travelStyle
    );

    const toggleInterest = (interestId) => {
        setInterests((current) => {
            if (current.includes(interestId)) {
                return current.filter((id) => id !== interestId);
            }

            return [...current, interestId];
        });
    };

    const nextStep = () => {
        if (step === 1 && !duration) {
            return;
        }

        if (step === 2 && interests.length === 0) {
            return;
        }

        if (step === 3 && !travelStyle) {
            return;
        }

        if (step < 3) {
            setStep((current) => current + 1);
        }
    };

    const previousStep = () => {
        if (step > 1) {
            setStep((current) => current - 1);
        }
    };

    const generateTrip = () => {
        if (!duration || interests.length === 0 || !travelStyle) {
            return;
        }

        setTripGenerated(true);
    };

    const resetPlanner = () => {
        setStep(1);
        setDuration("");
        setInterests([]);
        setTravelStyle("");
        setTripGenerated(false);
    };

    const recommendedDestinations = useMemo(() => {
        const destinations = [];

        interests.forEach((interest) => {
            const recommendations =
                destinationRecommendations[interest] || [];

            recommendations.forEach((destination) => {
                const alreadyAdded = destinations.some(
                    (item) => item.slug === destination.slug
                );

                if (!alreadyAdded) {
                    destinations.push(destination);
                }
            });
        });

        return destinations.slice(
            0,
            selectedDuration?.id === "short"
                ? 3
                : selectedDuration?.id === "medium"
                ? 5
                : 7
        );
    }, [interests, selectedDuration]);

    const estimatedBudget = useMemo(() => {
        if (!selectedDuration || !selectedStyle) {
            return null;
        }

        let averageDays = 5;

        if (selectedDuration.id === "medium") {
            averageDays = 7;
        }

        if (selectedDuration.id === "long") {
            averageDays = 11;
        }

        if (selectedDuration.id === "extended") {
            averageDays = 16;
        }

        const basePerDay = 70;

        const minimum = Math.round(
            averageDays * basePerDay * selectedStyle.multiplier
        );

        const maximum = Math.round(minimum * 1.35);

        return {
            minimum,
            maximum,
        };
    }, [selectedDuration, selectedStyle]);

    if (tripGenerated) {
        return (
            <div className="min-h-screen bg-[#fafaf7]">

                {/* Result Hero */}
                <section className="relative overflow-hidden bg-[#0F5132]">
                    <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[40px] border-white/10" />

                    <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">

                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white"
                        >
                            <ArrowLeftIcon className="h-4 w-4" />
                            Back to home
                        </Link>

                        <div className="mt-10 max-w-3xl">

                            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white">
                                <SparklesIcon className="h-4 w-4" />
                                Your personalized trip
                            </div>

                            <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                                Your Sri Lanka
                                <span className="block text-[#F4E9D5]">
                                    adventure starts here
                                </span>
                            </h1>

                            <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
                                We've created a starting itinerary based on
                                your trip duration, interests and travel
                                style.
                            </p>
                        </div>
                    </div>
                </section>

                <main className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8">

                    {/* Trip Summary */}
                    <div className="grid gap-4 sm:grid-cols-3">

                        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
                            <p className="text-xs font-bold uppercase tracking-[0.15em] text-gray-500">
                                Trip length
                            </p>

                            <p className="mt-2 text-lg font-bold text-gray-900">
                                {selectedDuration?.title}
                            </p>
                        </div>

                        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
                            <p className="text-xs font-bold uppercase tracking-[0.15em] text-gray-500">
                                Travel style
                            </p>

                            <p className="mt-2 text-lg font-bold text-gray-900">
                                {selectedStyle?.title}
                            </p>
                        </div>

                        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
                            <p className="text-xs font-bold uppercase tracking-[0.15em] text-gray-500">
                                Interests
                            </p>

                            <p className="mt-2 text-lg font-bold text-gray-900">
                                {interests.length} selected
                            </p>
                        </div>
                    </div>

                    {/* Recommended Destinations */}
                    <section className="mt-14">

                        <div className="mb-7">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-700">
                                Recommended for you
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                                Places worth exploring
                            </h2>

                            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600">
                                These destinations were selected based on
                                the interests you chose.
                            </p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {recommendedDestinations.map(
                                (destination) => (
                                    <article
                                        key={destination.slug}
                                        className="group rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                                    >
                                        <div className="flex items-start justify-between gap-4">

                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-50">
                                                <MapPinIcon className="h-6 w-6 text-green-700" />
                                            </div>

                                            <Link
                                                to={`/destinations/${destination.slug}`}
                                                className="rounded-full p-2 text-gray-400 transition hover:bg-green-50 hover:text-green-700"
                                                aria-label={`Explore ${destination.name}`}
                                            >
                                                <ArrowRightIcon className="h-5 w-5" />
                                            </Link>
                                        </div>

                                        <h3 className="mt-5 text-xl font-bold text-gray-900 group-hover:text-green-700">
                                            {destination.name}
                                        </h3>

                                        <p className="mt-3 text-sm leading-6 text-gray-600">
                                            {destination.reason}
                                        </p>

                                        <div className="mt-5 space-y-2">
                                            {destination.activities.map(
                                                (activity) => (
                                                    <div
                                                        key={activity}
                                                        className="flex items-start gap-2 text-sm text-gray-600"
                                                    >
                                                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-green-700" />

                                                        <span>
                                                            {activity}
                                                        </span>
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    </article>
                                )
                            )}
                        </div>
                    </section>

                    {/* Budget */}
                    {estimatedBudget && (
                        <section className="mt-10 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100">

                            <div className="grid lg:grid-cols-[1fr_auto] lg:items-center">

                                <div className="p-7 sm:p-9">

                                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-700">
                                        Estimated trip budget
                                    </p>

                                    <h2 className="mt-3 text-2xl font-bold text-gray-900">
                                        ${estimatedBudget.minimum.toLocaleString()}{" "}
                                        – $
                                        {estimatedBudget.maximum.toLocaleString()}
                                    </h2>

                                    <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
                                        This is a general planning estimate
                                        based on your selected trip length
                                        and travel style. Actual costs can
                                        vary depending on accommodation,
                                        transportation, activities and
                                        travel dates.
                                    </p>
                                </div>

                                <div className="border-t border-gray-100 bg-[#fafaf7] p-7 lg:border-l lg:border-t-0 sm:p-9">

                                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-gray-500">
                                        Your style
                                    </p>

                                    <p className="mt-2 text-xl font-bold text-gray-900">
                                        {selectedStyle?.title}
                                    </p>
                                </div>
                            </div>
                        </section>
                    )}

                    {/* CTA */}
                    <section className="mt-10 overflow-hidden rounded-3xl bg-[#0F5132]">

                        <div className="flex flex-col gap-7 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">

                            <div className="max-w-2xl">

                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">
                                    Ready to make it real?
                                </p>

                                <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                                    Turn your recommendations into a real
                                    itinerary
                                </h2>

                                <p className="mt-3 text-sm leading-6 text-white/70 sm:text-base">
                                    Explore destinations, hotels and tour
                                    packages to build your perfect Sri Lankan
                                    adventure.
                                </p>
                            </div>

                            <div className="flex flex-col gap-3 sm:flex-row">

                                <Link
                                    to="/destinations"
                                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-green-800 transition hover:bg-gray-100"
                                >
                                    Explore destinations

                                    <ArrowRightIcon className="h-4 w-4" />
                                </Link>

                                <button
                                    type="button"
                                    onClick={resetPlanner}
                                    className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                                >
                                    Start over
                                </button>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fafaf7]">

            {/* Header */}
            <section className="relative overflow-hidden bg-[#0F5132]">

                <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[40px] border-white/10" />

                <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white"
                    >
                        <ArrowLeftIcon className="h-4 w-4" />
                        Back to home
                    </Link>

                    <div className="mt-8 max-w-3xl">

                        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white">
                            <SparklesIcon className="h-4 w-4" />
                            Plan your trip
                        </div>

                        <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Let's build your
                            <span className="block text-[#F4E9D5]">
                                perfect Sri Lankan journey
                            </span>
                        </h1>

                        <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
                            Tell us a little about your trip and we'll suggest
                            destinations and experiences that match your
                            travel style.
                        </p>
                    </div>
                </div>
            </section>

            <main className="mx-auto max-w-4xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8">

                {/* Progress */}
                <div className="mb-10">

                    <div className="flex items-center justify-between">

                        {[1, 2, 3].map((number) => (
                            <div
                                key={number}
                                className="flex flex-1 items-center"
                            >
                                <div
                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold transition ${
                                        step >= number
                                            ? "bg-green-700 text-white"
                                            : "bg-white text-gray-400 ring-1 ring-gray-200"
                                    }`}
                                >
                                    {step > number ? (
                                        <CheckIcon className="h-5 w-5" />
                                    ) : (
                                        number
                                    )}
                                </div>

                                {number < 3 && (
                                    <div
                                        className={`mx-3 h-1 flex-1 rounded-full transition ${
                                            step > number
                                                ? "bg-green-700"
                                                : "bg-gray-200"
                                        }`}
                                    />
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="mt-4 grid grid-cols-3 text-center text-xs font-semibold text-gray-500">
                        <span>Trip length</span>
                        <span>Interests</span>
                        <span>Travel style</span>
                    </div>
                </div>

                {/* Planner Card */}
                <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-gray-100 sm:p-8 lg:p-10">

                    {/* STEP 1 */}
                    {step === 1 && (
                        <div>

                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-700">
                                Step 1 of 3
                            </p>

                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
                                How long will you stay?
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
                                Choose the option that best matches your
                                available travel time.
                            </p>

                            <div className="mt-8 grid gap-4 sm:grid-cols-2">

                                {tripDurations.map((item) => {
                                    const selected =
                                        duration === item.id;

                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onClick={() =>
                                                setDuration(item.id)
                                            }
                                            className={`relative rounded-2xl p-5 text-left transition-all duration-200 ${
                                                selected
                                                    ? "bg-green-50 ring-2 ring-green-700"
                                                    : "bg-[#fafaf7] ring-1 ring-gray-200 hover:ring-green-300"
                                            }`}
                                        >
                                            {selected && (
                                                <span className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-green-700">
                                                    <CheckIcon className="h-4 w-4 text-white" />
                                                </span>
                                            )}

                                            <h3 className="text-lg font-bold text-gray-900">
                                                {item.title}
                                            </h3>

                                            <p className="mt-2 text-sm leading-5 text-gray-600">
                                                {item.description}
                                            </p>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* STEP 2 */}
                    {step === 2 && (
                        <div>

                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-700">
                                Step 2 of 3
                            </p>

                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
                                What do you like?
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
                                Select as many interests as you want.
                            </p>

                            <div className="mt-8 grid gap-4 sm:grid-cols-2">

                                {travelInterests.map((interest) => {
                                    const selected =
                                        interests.includes(interest.id);

                                    return (
                                        <button
                                            key={interest.id}
                                            type="button"
                                            onClick={() =>
                                                toggleInterest(
                                                    interest.id
                                                )
                                            }
                                            className={`relative rounded-2xl p-5 text-left transition-all duration-200 ${
                                                selected
                                                    ? "bg-green-50 ring-2 ring-green-700"
                                                    : "bg-[#fafaf7] ring-1 ring-gray-200 hover:ring-green-300"
                                            }`}
                                        >
                                            <div className="flex items-start gap-4">

                                                <span
                                                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition ${
                                                        selected
                                                            ? "border-green-700 bg-green-700"
                                                            : "border-gray-300 bg-white"
                                                    }`}
                                                >
                                                    {selected && (
                                                        <CheckIcon className="h-4 w-4 text-white" />
                                                    )}
                                                </span>

                                                <div>
                                                    <h3 className="font-bold text-gray-900">
                                                        {interest.title}
                                                    </h3>

                                                    <p className="mt-1 text-sm leading-5 text-gray-600">
                                                        {
                                                            interest.description
                                                        }
                                                    </p>
                                                </div>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {interests.length === 0 && (
                                <p className="mt-5 text-sm font-medium text-amber-700">
                                    Select at least one interest to continue.
                                </p>
                            )}
                        </div>
                    )}

                    {/* STEP 3 */}
                    {step === 3 && (
                        <div>

                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-700">
                                Step 3 of 3
                            </p>

                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
                                Choose your travel style
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
                                Choose the kind of travel experience you
                                prefer.
                            </p>

                            <div className="mt-8 space-y-4">

                                {travelStyles.map((style) => {
                                    const selected =
                                        travelStyle === style.id;

                                    return (
                                        <button
                                            key={style.id}
                                            type="button"
                                            onClick={() =>
                                                setTravelStyle(style.id)
                                            }
                                            className={`relative flex w-full items-center justify-between gap-4 rounded-2xl p-5 text-left transition-all duration-200 ${
                                                selected
                                                    ? "bg-green-50 ring-2 ring-green-700"
                                                    : "bg-[#fafaf7] ring-1 ring-gray-200 hover:ring-green-300"
                                            }`}
                                        >
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-900">
                                                    {style.title}
                                                </h3>

                                                <p className="mt-1 text-sm leading-5 text-gray-600">
                                                    {style.description}
                                                </p>
                                            </div>

                                            <span
                                                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                                                    selected
                                                        ? "border-green-700 bg-green-700"
                                                        : "border-gray-300"
                                                }`}
                                            >
                                                {selected && (
                                                    <CheckIcon className="h-4 w-4 text-white" />
                                                )}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Navigation */}
                    <div className="mt-10 flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:items-center sm:justify-between">

                        {step > 1 ? (
                            <button
                                type="button"
                                onClick={previousStep}
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 px-5 py-3 text-sm font-bold text-gray-700 transition hover:border-gray-300 hover:bg-gray-50"
                            >
                                <ArrowLeftIcon className="h-4 w-4" />
                                Back
                            </button>
                        ) : (
                            <div />
                        )}

                        {step < 3 ? (
                            <button
                                type="button"
                                onClick={nextStep}
                                disabled={
                                    (step === 1 && !duration) ||
                                    (step === 2 &&
                                        interests.length === 0)
                                }
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-green-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Continue
                                <ArrowRightIcon className="h-4 w-4" />
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={generateTrip}
                                disabled={!travelStyle}
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-green-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Generate my trip
                                <SparklesIcon className="h-4 w-4" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Small reassurance */}
                <p className="mt-6 text-center text-xs leading-5 text-gray-500">
                    Your recommendations are generated from your selections.
                    No account or AI service is required.
                </p>
            </main>
        </div>
    );
}

export default PlanYourTrip;