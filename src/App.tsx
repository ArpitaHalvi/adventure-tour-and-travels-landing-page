import { useRef } from "react";
import "./App.css";
import Contact from "./components/Contact";
import Faq from "./components/Faq";
import Fleet from "./components/Fleet";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Packages from "./components/Packages";
import PopularRoutes from "./components/PopularRoutes";
import Pricing from "./components/Pricing";
import Reviews from "./components/Reviews";
import Services from "./components/Services";
import Steps from "./components/Steps";
import WhyUs from "./components/WhyUs";
import { usePageMotion } from "./hooks/usePageMotion";

function App() {
  const page = useRef<HTMLDivElement>(null);
  usePageMotion(page);

  return (
    <div ref={page}>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <PopularRoutes />
        <Fleet />
        <Packages />
        <WhyUs />
        <Steps />
        <Reviews />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
