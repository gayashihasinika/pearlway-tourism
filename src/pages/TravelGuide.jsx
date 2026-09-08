import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowLeftIcon,
    ArrowRightIcon,
    BookOpenIcon,
    CheckCircleIcon,
    MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

import TravelGuideCard from "../components/cards/TravelGuideCard";
import {
    travelGuideArticles,
    travelGuideCategories,
} from "../data/travelGuide";

function TravelGuide() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");

    const filteredArticles = useMemo(() => {
        return travelGuideArticles.filter((article) => {
            const matchesCategory =
                activeCategory === "All" ||
                article.category === activeCategory;

            const search = searchTerm.trim().toLowerCase();

            const matchesSearch =
                !search ||
                article.title.toLowerCase().includes(search) ||
                article.excerpt.toLowerCase().includes(search) ||
                article.category.toLowerCase().includes(search);

            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, searchTerm]);

    return (
        <div className="min-h-screen bg-[#fafaf7]">

            {/* Hero */}
            <section className="relative overflow-hidden bg-[#0F5132]">

                <div className="absolute inset-0 opacity-10">
                    <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border-[50px] border-white" />
                    <div className="absolute -bottom-48 -left-32 h-96 w-96 rounded-full border-[50px] border-white" />
                </div>

                <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">

                    <div className="max-w-3xl">

                        <Link
                            to="/"
                            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white/75 transition-colors hover:text-white"
                        >
                            <ArrowLeftIcon className="h-4 w-4" />
                            Back to home
                        </Link>

                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm">

                            <BookOpenIcon className="h-4 w-4" />

                            PearlWay Travel Guide
                        </div>

                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Everything you need
                            <span className="block text-[#F4E9D5]">
                                to know about Sri Lanka
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                            Discover destinations, local food, travel tips,
                            transportation advice and practical information
                            to help you plan your perfect Sri Lankan adventure.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main */}
            <main className="mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">

                {/* Search */}
                <div className="mx-auto max-w-2xl">

                    <div className="relative">

                        <MagnifyingGlassIcon className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(event.target.value)
                            }
                            placeholder="Search travel guides..."
                            className="w-full rounded-full border-0 bg-white py-4 pl-13 pr-5 text-sm text-gray-900 shadow-sm ring-1 ring-gray-200 outline-none transition focus:ring-2 focus:ring-green-600"
                        />
                    </div>
                </div>

                {/* Categories */}
                <div className="mt-8 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">

                    {travelGuideCategories.map((category) => {
                        const active = activeCategory === category;

                        return (
                            <button
                                key={category}
                                type="button"
                                onClick={() => setActiveCategory(category)}
                                className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                                    active
                                        ? "bg-green-700 text-white shadow-sm"
                                        : "bg-white text-gray-600 ring-1 ring-gray-200 hover:bg-green-50 hover:text-green-700"
                                }`}
                            >
                                {category}
                            </button>
                        );
                    })}
                </div>

                {/* Results */}
                <div className="mt-12">

                    <div className="mb-7 flex items-end justify-between gap-4">

                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-green-700">
                                Travel inspiration
                            </p>

                            <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                                Explore our guides
                            </h2>
                        </div>

                        <p className="text-sm text-gray-500">
                            {filteredArticles.length}{" "}
                            {filteredArticles.length === 1
                                ? "guide"
                                : "guides"}
                        </p>
                    </div>

                    {filteredArticles.length > 0 ? (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filteredArticles.map((article) => (
                                <TravelGuideCard
                                    key={article.id}
                                    article={article}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm ring-1 ring-gray-100">

                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-50">
                                <MagnifyingGlassIcon className="h-6 w-6 text-green-700" />
                            </div>

                            <h3 className="mt-5 text-xl font-bold text-gray-900">
                                No guides found
                            </h3>

                            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-600">
                                Try another search term or choose a different
                                category.
                            </p>

                            <button
                                type="button"
                                onClick={() => {
                                    setSearchTerm("");
                                    setActiveCategory("All");
                                }}
                                className="mt-6 rounded-full bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800"
                            >
                                Clear filters
                            </button>
                        </div>
                    )}
                </div>

                {/* Planning CTA */}
                <section className="mt-16 overflow-hidden rounded-3xl bg-[#0F5132]">

                    <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">

                        <div className="max-w-2xl">

                            <div className="flex items-center gap-2 text-white/70">
                                <CheckCircleIcon className="h-5 w-5" />

                                <span className="text-xs font-bold uppercase tracking-[0.18em]">
                                    Ready to explore?
                                </span>
                            </div>

                            <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                                Turn inspiration into your Sri Lankan journey
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-white/75 sm:text-base">
                                Explore destinations, discover experiences
                                and build a trip around the places you want to
                                see.
                            </p>
                        </div>

                        <Link
                            to="/plan-your-trip"
                            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-green-800 transition-all duration-300 hover:bg-gray-100"
                        >
                            Plan your trip

                            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default TravelGuide;