import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    emailjs
      .send(
        "service_vk1n65r",
        "template_icsj249",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "MoCBgHwM9DYPq8S6-"
      )
      .then(
        () => {
          setLoading(false);
          setStatus("✅ Message sent successfully!");
          setFormData({ name: "", email: "", message: "" });
        },
        () => {
          setLoading(false);
          setStatus("❌ Failed to send message. Try again.");
        }
      );
  };

  return (
    <section className="py-24 bg-[#1a120b]" id="contact">
      <div className="max-w-4xl mx-auto px-6 text-center">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-[#f5efe6] mb-6"
        >
          Get In Touch
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-[#cfc6b8] mb-12"
        >
          We'd love to hear from you. Send us a message!
        </motion.p>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-[#3c2a21] p-10 rounded-3xl 
                     shadow-[0_20px_50px_rgba(0,0,0,0.6)] 
                     space-y-6"
        >

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="w-full bg-transparent border border-[#2a1d17] text-[#f5efe6] rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#d5a26f]"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className="w-full bg-transparent border border-[#2a1d17] text-[#f5efe6] rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#d5a26f]"
          />

          <textarea
            rows="5"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            required
            className="w-full bg-transparent border border-[#2a1d17] text-[#f5efe6] rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-[#d5a26f]"
          ></textarea>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className="bg-[#d5a26f] text-[#1a120b] px-8 py-4 rounded-full font-semibold hover:bg-[#e6c3a5] transition duration-300 shadow-[0_10px_30px_rgba(213,162,111,0.3)]"
          >
            {loading ? "Sending..." : "Send Message"}
          </motion.button>

          {/* Status */}
          {status && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[#f5efe6] mt-4"
            >
              {status}
            </motion.p>
          )}

        </motion.form>

      </div>
    </section>
  );
}

export default Contact;