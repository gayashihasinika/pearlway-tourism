import {
    HeartIcon,
    MapIcon,
    SparklesIcon,
    SunIcon,
} from "@heroicons/react/24/outline";

const reasons = [
    {
        id: 1,
        title: "One island, endless experiences",
        description:
            "Travel from tropical beaches and misty mountains to ancient cities, tea country and incredible wildlife.",
        icon: MapIcon,
    },
    {
        id: 2,
        title: "Rich culture & heritage",
        description:
            "Discover centuries of history, sacred temples, traditional celebrations and unique Sri Lankan culture.",
        icon: SparklesIcon,
    },
    {
        id: 3,
        title: "Nature at every turn",
        description:
            "Experience waterfalls, forests, mountains, national parks and beautiful landscapes across the island.",
        icon: SunIcon,
    },
    {
        id: 4,
        title: "Warm island hospitality",
        description:
            "Meet welcoming people, experience local traditions and create memories that stay with you long after your journey.",
        icon: HeartIcon,
    },
];

function WhySriLanka() {
    return (
        <section
            id="why-sri-lanka"
            className="overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mx-auto max-w-3xl text-center">

                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-green-700">
                        <SparklesIcon className="h-4 w-4" />
                        Why Sri Lanka
                    </div>

                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                        Small island,
                        <span className="text-green-700">
                            {" "}big experiences
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600 sm:text-lg">
                        Few places offer this much variety in one destination.
                        Sri Lanka brings together beaches, mountains, wildlife,
                        history, food and unforgettable experiences.
                    </p>
                </div>

                {/* Main Content */}
                <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">

                    {/* Image */}
                    <div className="relative overflow-hidden rounded-[2rem]">
                        <img
                            src="/images/why-sri-lanka/sri-lanka-landscape.jpg"
                            alt="Beautiful Sri Lankan landscape"
                            className="h-[500px] w-full object-cover sm:h-[600px] lg:h-[620px]"
                            loading="lazy"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

                        {/* Image Text */}
                        <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">

                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                                Pearl of the Indian Ocean
                            </p>

                            <h3 className="mt-3 max-w-md text-2xl font-bold leading-tight text-white sm:text-3xl">
                                A journey filled with moments you'll never
                                forget.
                            </h3>
                        </div>
                    </div>

                    {/* Reasons */}
                    <div className="grid gap-4 sm:grid-cols-2">

                        {reasons.map((reason) => {
                            const Icon = reason.icon;

                            return (
                                <article
                                    key={reason.id}
                                    className="group rounded-3xl bg-[#fafaf7] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-green-50 hover:shadow-lg sm:p-7"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100 transition-colors duration-300 group-hover:bg-green-700">
                                        <Icon className="h-6 w-6 text-green-700 transition-colors duration-300 group-hover:text-white" />
                                    </div>

                                    <h3 className="mt-5 text-xl font-bold tracking-tight text-gray-900">
                                        {reason.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-gray-600">
                                        {reason.description}
                                    </p>
                                </article>
                            );
                        })}

                    </div>
                </div>

                {/* Stats */}
                <div className="mt-10 grid overflow-hidden rounded-3xl bg-[#0F5132] sm:grid-cols-3">

                    <div className="px-6 py-7 text-center sm:border-r sm:border-white/10">
                        <p className="text-3xl font-bold text-white sm:text-4xl">
                            8
                        </p>

                        <p className="mt-2 text-sm text-white/65">
                            UNESCO World Heritage Sites
                        </p>
                    </div>

                    <div className="border-t border-white/10 px-6 py-7 text-center sm:border-r sm:border-t-0 sm:border-white/10">
                        <p className="text-3xl font-bold text-white sm:text-4xl">
                            26+
                        </p>

                        <p className="mt-2 text-sm text-white/65">
                            National Parks & wildlife areas
                        </p>
                    </div>

                    <div className="border-t border-white/10 px-6 py-7 text-center sm:border-t-0">
                        <p className="text-3xl font-bold text-white sm:text-4xl">
                            1,300+
                        </p>

                        <p className="mt-2 text-sm text-white/65">
                            Kilometres of coastline
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default WhySriLanka;