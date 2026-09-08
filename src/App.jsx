import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import ThingsToDo from "./pages/ThingsToDo";
import TourPackages from "./pages/TourPackages";
import TravelGuide from "./pages/TravelGuide";
import PlanYourTrip from "./pages/PlanYourTrip";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/things-to-do" element={<ThingsToDo />} />
            <Route path="/tour-packages" element={<TourPackages />} />
            <Route path="/travel-guide" element={<TravelGuide />} />
            <Route path="/plan-your-trip" element={<PlanYourTrip />} />
        </Routes>
    );
}

export default App;