export const tripDurations = [
    {
        id: "short",
        title: "3–5 days",
        description: "A quick Sri Lankan escape",
        minDays: 3,
        maxDays: 5,
    },
    {
        id: "medium",
        title: "6–8 days",
        description: "A balanced island adventure",
        minDays: 6,
        maxDays: 8,
    },
    {
        id: "long",
        title: "9–14 days",
        description: "See more of Sri Lanka",
        minDays: 9,
        maxDays: 14,
    },
    {
        id: "extended",
        title: "15+ days",
        description: "Take your time and explore deeply",
        minDays: 15,
        maxDays: 21,
    },
];

export const travelInterests = [
    {
        id: "beaches",
        title: "Beaches",
        description: "Golden beaches and tropical coastlines",
    },
    {
        id: "mountains",
        title: "Mountains",
        description: "Hiking, tea country and scenic views",
    },
    {
        id: "wildlife",
        title: "Wildlife",
        description: "Safaris, elephants and wild nature",
    },
    {
        id: "culture",
        title: "Culture",
        description: "Temples, history and local traditions",
    },
    {
        id: "adventure",
        title: "Adventure",
        description: "Surfing, hiking and exciting experiences",
    },
    {
        id: "food",
        title: "Food",
        description: "Discover authentic Sri Lankan flavours",
    },
];

export const travelStyles = [
    {
        id: "budget",
        title: "Budget",
        description: "Great experiences while keeping costs low",
        multiplier: 1,
    },
    {
        id: "comfort",
        title: "Comfort",
        description: "A relaxed trip with comfortable stays",
        multiplier: 1.45,
    },
    {
        id: "luxury",
        title: "Luxury",
        description: "Premium stays and elevated experiences",
        multiplier: 2.2,
    },
];

export const destinationRecommendations = {
    beaches: [
        {
            name: "Mirissa",
            slug: "mirissa",
            reason: "Beautiful beaches, ocean views and a relaxed southern-coast atmosphere.",
            activities: [
                "Relax on Mirissa Beach",
                "Explore the southern coastline",
                "Enjoy a sunset by the ocean",
            ],
        },
        {
            name: "Galle",
            slug: "galle",
            reason: "Historic architecture, coastal scenery and the iconic Galle Fort.",
            activities: [
                "Explore Galle Fort",
                "Walk through the old town",
                "Visit nearby beaches",
            ],
        },
    ],

    mountains: [
        {
            name: "Ella",
            slug: "ella",
            reason: "Misty mountains, tea plantations, waterfalls and scenic hiking trails.",
            activities: [
                "Visit Nine Arch Bridge",
                "Hike Little Adam's Peak",
                "Explore tea plantations",
            ],
        },
        {
            name: "Nuwara Eliya",
            slug: "nuwara-eliya",
            reason: "Cool mountain weather, tea estates and beautiful highland scenery.",
            activities: [
                "Visit a tea plantation",
                "Explore the highlands",
                "Visit scenic waterfalls",
            ],
        },
    ],

    wildlife: [
        {
            name: "Yala",
            slug: "yala",
            reason: "An exciting wildlife destination famous for safari experiences.",
            activities: [
                "Go on a wildlife safari",
                "Look for elephants and leopards",
                "Explore the national park",
            ],
        },
        {
            name: "Sigiriya",
            slug: "sigiriya",
            reason: "Ancient heritage combined with beautiful natural surroundings.",
            activities: [
                "Explore the Sigiriya area",
                "Visit nearby nature attractions",
                "Discover ancient Sri Lankan history",
            ],
        },
    ],

    culture: [
        {
            name: "Kandy",
            slug: "kandy",
            reason: "A cultural centre surrounded by mountains, temples and history.",
            activities: [
                "Visit the Temple of the Sacred Tooth Relic",
                "Explore Kandy Lake",
                "Experience Sri Lankan culture",
            ],
        },
        {
            name: "Sigiriya",
            slug: "sigiriya",
            reason: "One of Sri Lanka's most important ancient heritage destinations.",
            activities: [
                "Climb Sigiriya Rock",
                "Explore the ancient fortress",
                "Discover the surrounding cultural sites",
            ],
        },
    ],

    adventure: [
        {
            name: "Ella",
            slug: "ella",
            reason: "A fantastic base for hiking, waterfalls and mountain adventures.",
            activities: [
                "Hike Little Adam's Peak",
                "Visit Nine Arch Bridge",
                "Explore waterfalls",
            ],
        },
        {
            name: "Arugam Bay",
            slug: "arugam-bay",
            reason: "A world-famous destination for surfing and coastal adventure.",
            activities: [
                "Try surfing",
                "Explore the coastline",
                "Enjoy the relaxed surf atmosphere",
            ],
        },
    ],

    food: [
        {
            name: "Colombo",
            slug: "colombo",
            reason: "A great place to discover Sri Lankan restaurants, street food and modern cuisine.",
            activities: [
                "Try Sri Lankan rice and curry",
                "Taste hoppers and kottu",
                "Explore local food spots",
            ],
        },
        {
            name: "Kandy",
            slug: "kandy",
            reason: "Experience traditional Sri Lankan flavours in the cultural heart of the island.",
            activities: [
                "Try traditional Sri Lankan dishes",
                "Visit local markets",
                "Discover regional flavours",
            ],
        },
    ],
};