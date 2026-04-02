import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section
      className="w-full min-h-screen bg-cover bg-center relative flex items-center justify-center pt-24 overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1509042239860-f550ce710b93')",
      }}
    >
      {/* Background subtle zoom */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#1a120b]/70"></div>

      {/* Content */}
      <div className="relative text-center px-6 max-w-4xl mx-auto">

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl 
                     font-bold text-[#f5efe6] 
                     mb-5 leading-tight"
        >
          Crafted in Black
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-sm sm:text-base md:text-lg 
                     text-[#cfc6b8] 
                     max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          Premium coffee experience in a minimal, timeless space.
        </motion.p>

        {/* Button */}
        <motion.button
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/menu")}
          className="px-8 py-3
                     bg-[#d5a26f] text-[#1a120b] text-sm sm:text-base font-medium
                     rounded-full
                     hover:bg-[#e6c3a5]
                     transition-all duration-300 shadow-md"
        >
          Explore Menu
        </motion.button>

      </div>
    </section>
  );
}