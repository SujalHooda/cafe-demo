function Contact() {
  return (
    <section className="py-24 bg-[#1a120b]" id="contact">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold text-[#f5efe6] mb-6">
          Get In Touch
        </h2>

        <p className="text-[#cfc6b8] mb-12">
          We'd love to hear from you. Send us a message!
        </p>

        <form className="bg-[#3c2a21] p-10 rounded-3xl 
                         shadow-[0_20px_50px_rgba(0,0,0,0.6)] 
                         space-y-6">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-transparent 
                       border border-[#2a1d17] 
                       text-[#f5efe6]
                       rounded-xl p-4 
                       focus:outline-none 
                       focus:ring-2 
                       focus:ring-[#d5a26f] 
                       focus:border-[#d5a26f]
                       transition"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full bg-transparent 
                       border border-[#2a1d17] 
                       text-[#f5efe6]
                       rounded-xl p-4 
                       focus:outline-none 
                       focus:ring-2 
                       focus:ring-[#d5a26f] 
                       focus:border-[#d5a26f]
                       transition"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full bg-transparent 
                       border border-[#2a1d17] 
                       text-[#f5efe6]
                       rounded-xl p-4 
                       focus:outline-none 
                       focus:ring-2 
                       focus:ring-[#d5a26f] 
                       focus:border-[#d5a26f]
                       transition"
          ></textarea>

          <button
            type="submit"
            className="bg-[#d5a26f] 
                       text-[#1a120b] 
                       px-8 py-4 
                       rounded-full 
                       font-semibold
                       hover:bg-[#e6c3a5] 
                       hover:scale-105
                       transition duration-300 
                       shadow-[0_10px_30px_rgba(213,162,111,0.3)]"
          >
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
}

export default Contact;