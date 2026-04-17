import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Problem from "@/components/Problem";
import About from "@/components/About";
import ContentColumns from "@/components/ContentColumns";
import Book from "@/components/Book";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

const Index = () => {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="overflow-hidden">
        <Hero />
        <Services />
        <Problem />
        <About />
        <ContentColumns />
        <Book />
        <FAQ />
        <FinalCTA />
        <Footer />
      </main>
    </>
  );
};

export default Index;
