export default function About() {
  return (
    <section className="bg-[#1a120b] py-24 px-6" id="about">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE - TEXT */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#f5efe6] mb-6">
            A Cozy Corner for{" "}
            <span className="text-[#d5a26f]">Good Coffee</span>
          </h2>

          <p className="text-[#cfc6b8] leading-relaxed mb-6">
            Brew Haven was created to bring people together over handcrafted
            beverages and warm conversations. Every bean is selected carefully
            to ensure rich flavor and unforgettable aroma.
          </p>

          <p className="text-[#cfc6b8] leading-relaxed">
            Whether you're working, meeting friends, or simply relaxing —
            we promise a premium café experience.
          </p>
        </div>

        {/* RIGHT SIDE - IMAGE */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb"
            alt="Cafe interior"
            className="rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.6)]"
          />
        </div>

      </div>
    </section>
  );
}