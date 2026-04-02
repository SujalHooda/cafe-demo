import menuData from "../data/menuData";
import { motion } from "framer-motion";

function Menu() {
  return (
    <section id="menu" className="bg-[#1a120b] py-28 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#f5efe6] mb-4">
            Our Signature Menu
          </h2>
          <p className="text-[#cfc6b8] max-w-xl mx-auto">
            Crafted with passion and premium ingredients.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
          className="grid md:grid-cols-3 gap-10"
        >
          {menuData.map((item) => (
            <motion.div
              key={item.id}
              variants={{
                hidden: { opacity: 0, y: 80 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="bg-[#3c2a21] rounded-2xl overflow-hidden 
                         border border-[#2a1d17] 
                         hover:border-[#d5a26f]
                         transition duration-500
                         shadow-[0_10px_30px_rgba(0,0,0,0.4)] 
                         hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <motion.img
                  src={item.img}
                  alt={item.name}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.4 }}
                  className="h-60 w-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-[#f5efe6] mb-2">
                  {item.name}
                </h3>

                <p className="text-[#cfc6b8] text-sm mb-4">
                  {item.desc}
                </p>

                <p className="text-[#d5a26f] font-bold text-lg">
                  {item.price}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default Menu;