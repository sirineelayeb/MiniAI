import HomeNavbar from "../components/home/HomeNavbar";
import HeroSection from "../components/home/HeroSection";
import SuggestionsSection from "../components/home/SuggestionsSection";
import HomeFooter from "../components/home/HomeFooter";

import "./HomePage.css";

function HomePage() {
  return (
    <div className="home-page">
      <HomeNavbar />

      <main className="home-main">
        <HeroSection />
        <SuggestionsSection />
      </main>

      <HomeFooter />
    </div>
  );
}

export default HomePage;
