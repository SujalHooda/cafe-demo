import { FaInstagram, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";

function Footer() {
  return (
    <footer className="bg-[#1a120b] text-[#cfc6b8] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Logo */}
        <motion.h3
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-[#f5efe6] mb-4"
        >
          Brew Haven <span className="text-[#d5a26f]">☕</span>
        </motion.h3>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-[#cfc6b8] max-w-xl mx-auto mb-8"
        >
          Premium handcrafted coffee in the heart of Rajpura. 
          Where every sip tells a story.
        </motion.p>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex justify-center gap-8 mb-8 text-2xl"
        >
          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2 }}
            className="hover:text-[#d5a26f] transition duration-300"
          >
            <FaInstagram />
          </motion.a>

          <motion.a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2 }}
            className="hover:text-[#d5a26f] transition duration-300"
          >
            <FaMapMarkerAlt />
          </motion.a>

          <motion.a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2 }}
            className="hover:text-[#d5a26f] transition duration-300"
          >
            <FaWhatsapp />
          </motion.a>
        </motion.div>

        {/* Bottom Line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-[#2a1d17] pt-6 text-sm"
        >
          © {new Date().getFullYear()} Brew Haven. All rights reserved.
        </motion.div>

      </div>
    </footer>
  );
}

export default Footer;