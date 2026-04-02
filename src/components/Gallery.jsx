import { motion } from "framer-motion";

function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1569096651661-820d0de8b4ab?w=600&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0",
    "https://images.unsplash.com/photo-1521017432531-fbd92d768814",
    "https://images.unsplash.com/photo-1514066558159-fc8c737ef259",
  ];

  return (
    <section className="py-24 bg-[#1a120b]" id="gallery">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-[#f5efe6] mb-4"
        >
          Our Coffee Moments
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-[#cfc6b8] mb-14"
        >
          A glimpse of the warmth & aroma inside Brew Haven.
        </motion.p>

        {/* Grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
        >
          {images.map((img, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                show: { opacity: 1, scale: 1 },
              }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.03 }}
              className="relative overflow-hidden rounded-2xl 
                         bg-[#3c2a21] 
                         shadow-[0_10px_30px_rgba(0,0,0,0.5)] 
                         group 
                         transition duration-500"
            >
              {/* Image */}
              <motion.img
                src={img}
                alt="Cafe"
                className="h-72 w-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5 }}
              />

              {/* Overlay effect */}
              <div className="absolute inset-0 bg-[#1a120b]/40 
                              opacity-0 group-hover:opacity-100 
                              transition duration-500"></div>

              {/* Optional subtle glow */}
              <div className="absolute inset-0 
                              shadow-[inset_0_0_40px_rgba(213,162,111,0.2)] 
                              opacity-0 group-hover:opacity-100 
                              transition duration-500"></div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default Gallery;