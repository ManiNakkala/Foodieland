export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-orange-50 to-green-50 py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Discover the 
              <span className="text-orange-500"> Best</span> 
              <br />
              Food & Recipes
            </h1>
            <p className="text-xl text-gray-600">
              Join our community of food lovers and discover amazing recipes from around the world. 
              From quick weeknight dinners to gourmet weekend treats.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-orange-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-600 transition-colors">
                Explore Recipes →
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold hover:border-orange-500 hover:text-orange-500 transition-colors">
                Watch Video
              </button>
            </div>

            <div className="flex items-center space-x-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500">10K+</div>
                <div className="text-gray-600 text-sm">Recipes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-500">50K+</div>
                <div className="text-gray-600 text-sm">Happy Cooks</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-500">5K+</div>
                <div className="text-gray-600 text-sm">Reviews</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg"
              alt="Delicious food spread"
              className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}