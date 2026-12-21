import { useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import Skills from "./components/Skills/Skills";
import Services from "./components/Services/Services";
import Projects from "./components/Projects/Projects";
import Testimonials from "./components/Testimonials/Testimonials";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import ChatBubble from "./components/ChatBot/ChatBubble";

const App = () => {
  // Wakes up the chatbot API server (hosted on a sleeping free tier).
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/ping`).catch((err) => console.error("Ping failed:", err));
  }, []);

  return (
    <div className="overflow-x-clip">
      <a
        href="#main"
        className="sr-only-focusable fixed left-4 top-4 z-[70] rounded-full bg-navy px-5 py-3 text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
   
        <Experience />
             <About />
        <Skills />
        <Services />
        <Projects />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <ChatBubble />
    </div>
  );
};

export default App;
