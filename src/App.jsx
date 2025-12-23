import Navbar from "./components/Navbar";
import Hero3D from "./components/Hero3D";
import Cars from "./components/Cars";
import Services from "./components/Services";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero3D />
      <Cars />
      <Services />
      <FAQ />
      <Contact />
      <Footer />

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/212634864302?text=Salam%20OUJABAR_CARS45%2C%20je%20veux%20r%C3%A9server%20une%20voiture."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 rounded-full bg-emerald-500 px-5 py-3 text-sm font-bold text-black shadow-lg hover:bg-emerald-400"
      >
        WhatsApp
      </a>
    </div>
  );
}
