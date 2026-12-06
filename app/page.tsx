import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Writing from "@/components/Writing";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";


export default function Home() {
  return (
    <>
      <span id="top" />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Writing />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
