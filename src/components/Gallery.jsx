function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1569096651661-820d0de8b4ab?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2FmZXxlbnwwfHwwfHx8MA%3D%3D",
    "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0",
    "https://images.unsplash.com/photo-1521017432531-fbd92d768814",
    "https://images.unsplash.com/photo-1514066558159-fc8c737ef259?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  ];

  return (
    <section className="py-24 bg-[#1a120b]" id="gallery">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        <h2 className="text-4xl font-bold text-[#f5efe6] mb-4">
          Our Coffee Moments
        </h2>

        <p className="text-[#cfc6b8] mb-14">
          A glimpse of the warmth & aroma inside Brew Haven.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl 
                         bg-[#3c2a21] 
                         shadow-[0_10px_30px_rgba(0,0,0,0.5)] 
                         group 
                         hover:shadow-[0_0_25px_rgba(213,162,111,0.4)] 
                         transition duration-500"
            >
              <img
                src={img}
                alt="Cafe"
                className="h-72 w-full object-cover 
                           transform group-hover:scale-110 
                           transition duration-500"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Gallery;