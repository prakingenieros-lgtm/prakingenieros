import Header from "@/app/components/Header";
import Hero from "@/app/components/Hero";
import Services from "@/app/components/Services";
import Clients from "@/app/components/Clients";
import Projects from "@/app/components/Projects";
import HomeCTA from "@/app/components/HomeCTA";
import Footer from "@/app/components/Footer";
import BackToTop from "@/app/components/BackToTop";
import WhatsAppButton from "@/app/components/WhatsAppButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <Clients />
        <Projects />
        <HomeCTA />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </div>
  );
}
