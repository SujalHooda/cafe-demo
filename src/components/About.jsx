import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="bg-[#1a120b] py-24 px-6" id="about">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE - TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#f5efe6] mb-6">
            A Cozy Corner for{" "}
            <span className="text-[#d5a26f]">Good Coffee</span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-[#cfc6b8] leading-relaxed mb-6"
          >
            Brew Haven was created to bring people together over handcrafted
            beverages and warm conversations. Every bean is selected carefully
            to ensure rich flavor and unforgettable aroma.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-[#cfc6b8] leading-relaxed"
          >
            Whether you're working, meeting friends, or simply relaxing —
            we promise a premium café experience.
          </motion.p>
        </motion.div>

        {/* RIGHT SIDE - IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <motion.img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb"
            alt="Cafe interior"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.6)]"
          />
        </motion.div>

      </div>
    </section>
  );
}