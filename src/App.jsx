import CursorDot from "./components/CursorDot";
import CursorOutline from "./components/CursorOutline";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import ProjectsSection from "./components/ProjectsSection";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollTopButton from "./components/ScrollTopButton";
import HireModal from "./components/HireModal";
import usePortfolioEffects from "./hooks/usePortfolioEffects";

export default function App() {
  usePortfolioEffects();

  return (
    <>
      <CursorDot />
      <CursorOutline />
      <Preloader />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <ProjectsSection />
      <Services />
      <Contact />
      <Footer />
      <ScrollTopButton />
      <HireModal />
    </>
  );
}
