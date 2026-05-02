import Hero from "@/components/sections/Hero";
import Positioning from "@/components/sections/Positioning";
import Impact from "@/components/sections/Impact";
import Differentiator from "@/components/sections/Differentiator";
import Projects from "@/components/sections/Projects";
import Stack from "@/components/sections/Stack";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Positioning />
      <Impact />
      <Differentiator />
      <Projects />
      <Stack />
      <Contact />
      <Footer />
    </>
  );
}