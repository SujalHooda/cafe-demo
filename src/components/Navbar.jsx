import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  const handleNavClick = (id) => {
    if (location.pathname === "/") {
      scrollToSection(id);
    } else {
      navigate("/");
      setTimeout(() => {
        scrollToSection(id);
      }, 100);
    }
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#1a120b]/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        {/* Logo */}
        <h1
          onClick={() => handleNavClick("home")}
          className="text-2xl font-bold text-[#d5a26f] tracking-wide cursor-pointer"
        >
          BREW HAVEN
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-[#cfc6b8] font-medium">
          <li onClick={() => handleNavClick("about")} className="hover:text-[#d5a26f] cursor-pointer">
            About
          </li>
          <li onClick={() => handleNavClick("menu")} className="hover:text-[#d5a26f] cursor-pointer">
            Menu
          </li>
          <li onClick={() => handleNavClick("gallery")} className="hover:text-[#d5a26f] cursor-pointer">
            Gallery
          </li>
          <li onClick={() => handleNavClick("contact")} className="hover:text-[#d5a26f] cursor-pointer">
            Contact
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <div className="md:hidden text-[#d5a26f] text-3xl cursor-pointer">
          {menuOpen ? (
            <HiX onClick={() => setMenuOpen(false)} />
          ) : (
            <HiMenu onClick={() => setMenuOpen(true)} />
          )}
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1a120b] text-[#cfc6b8] px-6 pb-6 space-y-4">
          <div onClick={() => handleNavClick("about")} className="hover:text-[#d5a26f] cursor-pointer">
            About
          </div>
          <div onClick={() => handleNavClick("menu")} className="hover:text-[#d5a26f] cursor-pointer">
            Menu
          </div>
          <div onClick={() => handleNavClick("gallery")} className="hover:text-[#d5a26f] cursor-pointer">
            Gallery
          </div>
          <div onClick={() => handleNavClick("contact")} className="hover:text-[#d5a26f] cursor-pointer">
            Contact
          </div>
        </div>
      )}
    </nav>
  );
}