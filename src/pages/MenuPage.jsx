import { motion } from "framer-motion";

export default function MenuPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <section className="bg-black text-[#f5efe6] min-h-screen py-24 px-6">
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h1 className="text-4xl md:text-6xl font-light tracking-wider">
              Coffee Menu
            </h1>
            <div className="w-20 h-[2px] bg-[#d5a26f] mx-auto mt-6"></div>
          </motion.div>

          {/* Top Images */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.2 } },
            }}
            className="grid md:grid-cols-3 gap-6 mb-24"
          >
            {[
              "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=600",
              "https://plus.unsplash.com/premium_photo-1695750679584-b8e21965ef0f?w=600",
              "https://images.unsplash.com/photo-1628556820645-63ba5f90e6a2?w=600",
            ].map((src, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  show: { opacity: 1, scale: 1 },
                }}
                transition={{ duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
                className="overflow-hidden rounded-lg"
              >
                <img
                  src={src}
                  className="h-52 md:h-60 w-full object-cover 
                             transition duration-500 hover:scale-110"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Menu Grid */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.2 } },
            }}
            className="grid md:grid-cols-3 gap-20"
          >

            <MenuColumn title="Breakfast" items={[
              { name: "Avocado Toast", price: "₹280" },
              { name: "Classic Pancakes", price: "₹250" },
              { name: "Omelette Platter", price: "₹260" },
              { name: "Granola Bowl", price: "₹220" },
              { name: "French Toast", price: "₹240" },
            ]} />

            <MenuColumn title="Coffee & Espresso" items={[
              { name: "Espresso", price: "₹120" },
              { name: "Americano", price: "₹150" },
              { name: "Cappuccino", price: "₹180" },
              { name: "Latte", price: "₹190" },
              { name: "Flat White", price: "₹200" },
              { name: "Mocha", price: "₹210" },
            ]} />

            <MenuColumn title="Signature Specials" items={[
              { name: "Caramel Hazelnut Latte", price: "₹240" },
              { name: "Dark Chocolate Mocha", price: "₹260" },
              { name: "Vanilla Cold Brew", price: "₹230" },
              { name: "Cinnamon Honey Latte", price: "₹250" },
            ]} />

            <MenuColumn title="Tea Selection" items={[
              { name: "English Breakfast", price: "₹150" },
              { name: "Earl Grey", price: "₹160" },
              { name: "Green Tea", price: "₹140" },
              { name: "Chamomile", price: "₹170" },
              { name: "Masala Chai", price: "₹160" },
            ]} />

            <MenuColumn title="Cold Beverages" items={[
              { name: "Iced Latte", price: "₹200" },
              { name: "Cold Brew", price: "₹220" },
              { name: "Iced Mocha", price: "₹230" },
              { name: "Chocolate Frappe", price: "₹260" },
              { name: "Fresh Lemon Soda", price: "₹140" },
            ]} />

            <MenuColumn title="Desserts & Bakery" items={[
              { name: "Butter Croissant", price: "₹140" },
              { name: "Chocolate Muffin", price: "₹160" },
              { name: "Banana Bread", price: "₹150" },
              { name: "Tiramisu", price: "₹220" },
              { name: "Cheesecake", price: "₹240" },
              { name: "Chocolate Brownie", price: "₹200" },
            ]} />

          </motion.div>

        </div>
      </section>
    </motion.div>
  );
}

function MenuColumn({ title, items }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 60 },
        show: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-lg tracking-wide font-semibold mb-6 pb-2 border-b border-[#d5a26f]">
        {title}
      </h2>

      <div className="space-y-4">
        {items.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ x: 6 }}
            className="flex justify-between text-base 
                       hover:text-white 
                       transition duration-300 cursor-pointer"
          >
            <span className="text-[#cfc6b8]">{item.name}</span>
            <span className="text-[#d5a26f] font-medium">
              {item.price}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}