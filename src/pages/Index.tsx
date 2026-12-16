import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Problem from "@/components/Problem";
import About from "@/components/About";
import Speaking from "@/components/Speaking";
import Book from "@/components/Book";
import PressKit from "@/components/PressKit";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import { ContactProvider } from "@/contexts/ContactContext";

const Index = () => {
  // Link direto para uma seção (ex.: lucasandrade.space/#kit): rola até ela depois de montar
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return;
    const timer = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    }, 100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <ContactProvider>
      <CustomCursor />
      <Navbar />
      <main className="overflow-hidden">
        <Hero />
        <Projects />
        <Problem />
        <About />
        <Speaking />
        <Book />
        <PressKit />
        <Contact />
        <Footer />
      </main>
    </ContactProvider>
  );
};

export default Index;
