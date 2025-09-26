export default function FeaturedRecipes() {
  const recipes = [
    {
      title: "Creamy Pasta Carbonara",
      image: "https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg",
      time: "30 mins",
      servings: "4 people",
      rating: "4.8",
      category: "Italian"
    },
    {
      title: "Asian Salmon Bowl",
      image: "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg",
      time: "25 mins",
      servings: "2 people",
      rating: "4.9",
      category: "Asian"
    },
    {
      title: "Chocolate Lava Cake",
      image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg",
      time: "45 mins",
      servings: "6 people",
      rating: "4.7",
      category: "Dessert"
    },
    {
      title: "Chicken Wrap",
      image: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
      time: "25 mins",
      servings: "1 people",
      rating: "4.7",
      category: "Italian"
    },
    {
      title: "Creamy Pasta Spl",
      image: "https://images.pexels.com/photos/803963/pexels-photo-803963.jpeg",
      time: "30 mins",
      servings: "2 people",
      rating: "4.8",
      category: "Italian"
    },{
      title: "Asian Burger",
      image: "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg",
      time: "15 mins",
      servings: "2 people",
      rating: "4.5",
      category: "Asian"
    }
  ];

  return (
    <section id="recipes" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Recipes</h2>
          <p className="text-xl text-gray-600">
            Discover our most popular recipes loved by food enthusiasts worldwide
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.map((recipe, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
              <div className="relative">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {recipe.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {recipe.title}
                </h3>
                <div className="flex items-center justify-between text-gray-600 mb-4 text-sm">
                  <span>⏱️ {recipe.time}</span>
                  <span>👥 {recipe.servings}</span>
                  <span>⭐ {recipe.rating}</span>
                </div>
                <button className="w-full bg-gray-50 text-gray-700 py-3 rounded-xl font-medium hover:bg-orange-500 hover:text-white transition-colors">
                  View Recipe
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}