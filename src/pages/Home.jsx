import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";
import Experience from "../components/sections/Experience";
import Hero from "../components/sections/Hero";
import SelectedWork from "../components/sections/SelectedWork";
import TechStack from "../components/sections/TechStack";

export default function Home() {
  return (
    <div className="theme-surface flex min-h-screen flex-col bg-warm-ivory text-near-black antialiased selection:bg-orange-accent selection:text-near-black">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <SelectedWork />
        <TechStack />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
