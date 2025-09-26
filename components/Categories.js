export default function Categories() {
  const categories = [
    { name: "Italian", emoji: "🍕", color: "from-red-400 to-red-500", count: "1,200+ recipes" },
    { name: "Desserts", emoji: "🍰", color: "from-pink-400 to-pink-500", count: "800+ recipes" },
    { name: "Beverages", emoji: "☕", color: "from-amber-400 to-amber-500", count: "500+ recipes" },
    { name: "Seafood", emoji: "🐟", color: "from-blue-400 to-blue-500", count: "650+ recipes" },
    { name: "Meat", emoji: "🥩", color: "from-orange-400 to-orange-500", count: "900+ recipes" },
    { name: "Healthy", emoji: "🥗", color: "from-green-400 to-green-500", count: "1,100+ recipes" }
  ];

  return (
    <section id="categories" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Recipe Categories</h2>
          <p className="text-xl text-gray-600">
            Explore our diverse collection of recipes organized by cuisine and type
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => (
            <div key={index} className="cursor-pointer group">
              <div className={`bg-gradient-to-br ${category.color} rounded-2xl p-8 text-center text-white hover:scale-105 transition-transform shadow-lg`}>
                <div className="text-4xl mb-4">{category.emoji}</div>
                <h3 className="font-bold text-lg mb-2">{category.name}</h3>
                <p className="text-sm opacity-90">{category.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}