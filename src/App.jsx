import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Startups from "./pages/Startups";
import Events from "./pages/Events";
import Join from "./pages/Join";
import Contact from "./pages/Contacts";

function App() {
  return (
    <div className="min-h-screen font-sans text-stone-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Startups />
        <Events />
        <Join />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
