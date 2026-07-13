import React from "react";
import Navbar from "./components/Navbar";
import WelcomeHeader from "./components/WelcomeHeader";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Certificates from "./components/Certificates";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import { useIntersectionObserver } from "./hooks/useIntersectionObserver";

function App() {
  // Initialize scroll tracking observer for fade-up transitions
  const observe = useIntersectionObserver({
    threshold: 0.02,
    rootMargin: "0px 0px 50px 0px",
  });

  return (
    <>
      {/* Background Animated Neon Glow System */}
      <div className="bg-grid-glow"></div>

      {/* Global Navigation Bar */}
      <Navbar />

      {/* Full-width landing header page outside container */}
      <WelcomeHeader />

      {/* Main Container */}
      <main className="app-container">
        {/* Hero & About Section */}
        <Hero sectionRef={observe} />

        {/* Professional Experience & Education Section */}
        <Experience sectionRef={observe} />

        {/* Project Showcase Section */}
        <Projects sectionRef={observe} />

        {/* Technical Skills Section */}
        <Skills sectionRef={observe} />

        {/* Professional Certifications Gallery Section */}
        <Certificates sectionRef={observe} />

        {/* Interactive Resume View Section */}
        <Resume sectionRef={observe} />

        {/* Contact Form & Footer Section */}
        <Contact sectionRef={observe} />
      </main>
    </>
  );
}

export default App;
