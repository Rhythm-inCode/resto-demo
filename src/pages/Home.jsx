import Hero from "../components/Hero";
import Featured from "../components/Featured";
import DiningExperience from "../components/DiningExperience";
import Events from "../components/Events";
import Recognition from "../components/Recognition";
import LocationPreview from "../components/LocationPreview";
import FinalCTA from "../components/FinalCTA";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <DiningExperience />
      <Events />
      <Recognition />
      <LocationPreview />
      <FinalCTA />
      <Footer />
    </>
  );
}
