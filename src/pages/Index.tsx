import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import About from "@/components/About";
import Services from "@/components/Services";
import ContentColumns from "@/components/ContentColumns";
import Book from "@/components/Book";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="overflow-hidden">
      <Hero />
      <Problem />
      <About />
      <Services />
      <ContentColumns />
      <Book />
      <FinalCTA />
      <Footer />
    </main>
  );
};

export default Index;
