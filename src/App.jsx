import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";

import Home from "./pages/Home";
import MenuPage from "./pages/MenuPage";

function App() {
  const location = useLocation();
  const [isDesktop, setIsDesktop] = useState(true);

  // 🔥 Detect screen size (disable glow on mobile)
  useEffect(() => {
    const checkScreen = () => {
      setIsDesktop(window.innerWidth > 768);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // 🔥 Smooth Scroll (Lenis)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // ✅ CLEANUP (VERY IMPORTANT)
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="font-sans">

      {/* Cursor Glow (only on desktop) */}
      {isDesktop && <CursorGlow />}

      <Navbar />

      {/* Page Transitions */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<MenuPage />} />
        </Routes>
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default App;