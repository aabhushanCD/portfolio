import MotionController from "@/components/MotionController";
import SiteNav from "@/components/SiteNav";
import About from "@/sections/About";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";
import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";

export default function Home() {
  return (
    <>
      <SiteNav />
      <MotionController />
      <main
        id="main"
        tabIndex={-1}
        className="pt-[60px] focus:outline-none md:pt-16"
      >
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
