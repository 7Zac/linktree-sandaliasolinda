import Hero from "@/components/Hero";
import Contact from "@/components/Contact";
import OnlineLinks from "@/components/OnlineLinks";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="shell">
      <Hero />
      <div className="page">
        <Contact />
        <OnlineLinks />
      </div>
      <Footer />
    </main>
  );
}
