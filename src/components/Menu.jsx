import menuData from "../data/menuData";

function Menu() {
  return (
    <section id="menu" className="bg-[#1a120b] py-28 px-6">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#f5efe6] mb-4">
            Our Signature Menu
          </h2>
          <p className="text-[#cfc6b8] max-w-xl mx-auto">
            Crafted with passion and premium ingredients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {menuData.map((item) => (
            <div
              key={item.id}
              className="bg-[#3c2a21] rounded-2xl overflow-hidden 
                         border border-[#2a1d17] 
                         hover:border-[#d5a26f] 
                         hover:-translate-y-2
                         transition duration-500"
            >
              <div className="overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="h-60 w-full object-cover 
                             hover:scale-105 
                             transition duration-500"
                />
              </div>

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
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Menu;