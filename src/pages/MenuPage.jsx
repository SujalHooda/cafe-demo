export default function MenuPage() {
  return (
    <section className="bg-black text-[#f5efe6] min-h-screen py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-light tracking-wider">
            Coffee Menu
          </h1>
          <div className="w-20 h-[2px] bg-[#d5a26f] mx-auto mt-6"></div>
        </div>

        {/* Top Images */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          <img
            src="https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBhbmNha2VzfGVufDB8fDB8fHww"
            className="h-52 md:h-60 w-full object-cover rounded-lg hover:scale-105 transition duration-500"
          />
          <img
            src="https://plus.unsplash.com/premium_photo-1695750679584-b8e21965ef0f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGNob2NsYXRlJTIwZnJhcHBlfGVufDB8fDB8fHww"
            className="h-52 md:h-60 w-full object-cover rounded-lg hover:scale-105 transition duration-500"
          />
          <img
            src="https://images.unsplash.com/photo-1628556820645-63ba5f90e6a2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YXZvY2FkbyUyMHRvYXN0fGVufDB8fDB8fHww"
            className="h-52 md:h-60 w-full object-cover rounded-lg hover:scale-105 transition duration-500"
          />
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-3 gap-20">

          <MenuColumn
            title="Breakfast"
            items={[
              { name: "Avocado Toast", price: "₹280" },
              { name: "Classic Pancakes", price: "₹250" },
              { name: "Omelette Platter", price: "₹260" },
              { name: "Granola Bowl", price: "₹220" },
              { name: "French Toast", price: "₹240" },
            ]}
          />

          <MenuColumn
            title="Coffee & Espresso"
            items={[
              { name: "Espresso", price: "₹120" },
              { name: "Americano", price: "₹150" },
              { name: "Cappuccino", price: "₹180" },
              { name: "Latte", price: "₹190" },
              { name: "Flat White", price: "₹200" },
              { name: "Mocha", price: "₹210" },
            ]}
          />

          <MenuColumn
            title="Signature Specials"
            items={[
              { name: "Caramel Hazelnut Latte", price: "₹240" },
              { name: "Dark Chocolate Mocha", price: "₹260" },
              { name: "Vanilla Cold Brew", price: "₹230" },
              { name: "Cinnamon Honey Latte", price: "₹250" },
            ]}
          />

          <MenuColumn
            title="Tea Selection"
            items={[
              { name: "English Breakfast", price: "₹150" },
              { name: "Earl Grey", price: "₹160" },
              { name: "Green Tea", price: "₹140" },
              { name: "Chamomile", price: "₹170" },
              { name: "Masala Chai", price: "₹160" },
            ]}
          />

          <MenuColumn
            title="Cold Beverages"
            items={[
              { name: "Iced Latte", price: "₹200" },
              { name: "Cold Brew", price: "₹220" },
              { name: "Iced Mocha", price: "₹230" },
              { name: "Chocolate Frappe", price: "₹260" },
              { name: "Fresh Lemon Soda", price: "₹140" },
            ]}
          />

          <MenuColumn
            title="Desserts & Bakery"
            items={[
              { name: "Butter Croissant", price: "₹140" },
              { name: "Chocolate Muffin", price: "₹160" },
              { name: "Banana Bread", price: "₹150" },
              { name: "Tiramisu", price: "₹220" },
              { name: "Cheesecake", price: "₹240" },
              { name: "Chocolate Brownie", price: "₹200" },
            ]}
          />

        </div>

      </div>
    </section>
  );
}

function MenuColumn({ title, items }) {
  return (
    <div>
      <h2 className="text-lg tracking-wide font-semibold mb-6 pb-2 border-b border-[#d5a26f]">
        {title}
      </h2>

      <div className="space-y-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex justify-between text-base hover:text-white transition duration-300"
          >
            <span className="text-[#cfc6b8]">{item.name}</span>
            <span className="text-[#d5a26f] font-medium">
              {item.price}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}