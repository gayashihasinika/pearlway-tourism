import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import PopularDestinations from "../components/PopularDestinations";
import ThingsToDo from "../components/ThingsToDo";
import FeaturedHotels from "../components/FeaturedHotels";
import TourPackages from "../components/TourPackages";
import SriLankaMap from "../components/SriLankaMap";
import WhySriLanka from "../components/WhySriLanka";
import TravelGuide from "../components/TravelGuide";
import Footer from "../components/Footer";

function Home() {
    return (
        <>
            <Navbar />

            <main>
                <Hero />

                <PopularDestinations />

                <ThingsToDo />

                <FeaturedHotels />

                <TourPackages />

                <SriLankaMap />

                <WhySriLanka />

                <TravelGuide />

            </main>

            <Footer />
        </>
    );
}

export default Home;
