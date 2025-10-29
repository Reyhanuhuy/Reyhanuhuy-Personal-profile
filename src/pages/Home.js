import React from "react";
import Navbar from "../components/Navbar";
import Profilecard from "../components/ProfileCard";
import Aboutsection from "../components/AboutSection";
import Skillssection from "../components/SkillsSection";
import Projectsection from "../components/ProjectSection";
import Testimonisection from "../components/TestimoniSection";
import Contactsection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-white">
      <Navbar />
      <Profilecard />
      <Aboutsection />|
      <Skillssection />
      <Projectsection />
      <Testimonisection />
      <Contactsection />
      <Footer />
    </div>
  );
}
