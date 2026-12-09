import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import About from "@/components/About";
import HowItWorks from "@/components/HowItWorks";
import Fund from "@/components/Fund";
import Voices from "@/components/Voices";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Trust />
        <About />
        <HowItWorks />
        <Fund />
        <Voices />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
