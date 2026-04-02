import { motion } from "framer-motion";

function Testimonials() {
  const reviews = [
    {
      name: "Aman Singh",
      role: "Regular Customer",
      text: "The cappuccino here is unmatched. The vibe feels premium yet cozy."
    },
    {
      name: "Priya Sharma",
      role: "Coffee Lover",
      text: "Absolutely love the ambience and the desserts. Perfect hangout spot."
    }
  ];

  return (
    <section className="py-24 bg-[#1a120b]">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-[#f5efe6] mb-14"
        >
          What Our Customers Say
        </motion.h2>

        {/* Grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.25,
              },
            },
          }}
          className="grid md:grid-cols-2 gap-10"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 80, scale: 0.95 },
                show: { opacity: 1, y: 0, scale: 1 },
              }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-[#3c2a21] 
                         border border-[#2a1d17] 
                         p-10 rounded-3xl 
                         shadow-[0_15px_40px_rgba(0,0,0,0.6)] 
                         hover:border-[#d5a26f] 
                         hover:shadow-[0_20px_50px_rgba(213,162,111,0.2)]
                         transition duration-300"
            >
              <p className="text-[#cfc6b8] text-lg leading-relaxed mb-6">
                “{review.text}”
              </p>

              <div>
                <h4 className="font-semibold text-[#d5a26f] text-lg">
                  {review.name}
                </h4>
                <p className="text-[#cfc6b8]/70 text-sm">
                  {review.role}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default Testimonials;