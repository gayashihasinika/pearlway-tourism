import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Destinations from "../components/Destinations";
import Packages from "../components/Packages";
import Fleet from "../components/Fleet";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import BookingForm from "../components/BookingForm";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      {/* scroll-mt-24 offsets each section below the fixed navbar height,
          so clicking a nav link doesn't hide the section title behind it */}
      <div className="[&>section]:scroll-mt-20">
        <Hero />
        <About />
        <Services />
        <Destinations />
        <Packages />
        <Fleet />
        <Gallery />
        <Testimonials />
        <BookingForm />
        <Contact />
      </div>

      <Footer />
    </>
  );
}

export default Home;