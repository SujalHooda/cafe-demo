import { FaInstagram, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#1a120b] text-[#cfc6b8] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h3 className="text-3xl font-bold text-[#f5efe6] mb-4">
          Brew Haven <span className="text-[#d5a26f]">☕</span>
        </h3>

        <p className="text-[#cfc6b8] max-w-xl mx-auto mb-8">
          Premium handcrafted coffee in the heart of Rajpura. 
          Where every sip tells a story.
        </p>

        {/* Social Icons */}
        <div className="flex justify-center gap-8 mb-8 text-2xl tracking-wide">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#d5a26f] transition duration-300"
          >
            <FaInstagram />
          </a>

          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#d5a26f] transition duration-300"
          >
            <FaMapMarkerAlt />
          </a>

          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#d5a26f] transition duration-300"
          >
            <FaWhatsapp />
          </a>
        </div>

        <div className="border-t border-[#2a1d17] pt-6 text-sm">
          © {new Date().getFullYear()} Brew Haven. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;