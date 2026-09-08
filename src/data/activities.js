import wildlifeImage from "../assets/images/activities/wildlife.jpg";
import adventureImage from "../assets/images/activities/adventure.jpg";
import beachesImage from "../assets/images/activities/beaches.jpg";
import cultureImage from "../assets/images/activities/culture.jpg";
import foodImage from "../assets/images/activities/food.jpg";
import natureImage from "../assets/images/activities/nature.jpg";

export const activities = [
    {
        id: 1,
        title: "Wildlife Safari",
        category: "Wildlife",
        location: "Yala National Park",
        image: wildlifeImage,
        description:
            "Spot elephants, leopards, crocodiles and many other incredible animals on a Sri Lankan safari.",
        slug: "wildlife-safari",
    },

    {
        id: 2,
        title: "Mountain Adventures",
        category: "Adventure",
        location: "Ella",
        image: adventureImage,
        description:
            "Hike through spectacular mountain landscapes, waterfalls and tea plantations around Ella.",
        slug: "mountain-adventures",
    },

    {
        id: 3,
        title: "Tropical Beach Escape",
        category: "Beaches",
        location: "Mirissa",
        image: beachesImage,
        description:
            "Relax on golden beaches, swim in turquoise waters and enjoy the beautiful southern coastline.",
        slug: "tropical-beach-escape",
    },

    {
        id: 4,
        title: "Discover Sri Lankan Culture",
        category: "Culture",
        location: "Kandy",
        image: cultureImage,
        description:
            "Experience ancient temples, traditional dance, historic sites and the rich culture of Sri Lanka.",
        slug: "sri-lankan-culture",
    },

    {
        id: 5,
        title: "Taste Sri Lankan Food",
        category: "Food",
        location: "Colombo",
        image: foodImage,
        description:
            "Discover spicy curries, hoppers, kottu, string hoppers and the unforgettable flavours of Sri Lankan cuisine.",
        slug: "sri-lankan-food",
    },

    {
        id: 6,
        title: "Explore Tea Country",
        category: "Nature",
        location: "Nuwara Eliya",
        image: natureImage,
        description:
            "Walk through endless tea plantations and enjoy waterfalls, forests and breathtaking mountain scenery.",
        slug: "explore-tea-country",
    },
];