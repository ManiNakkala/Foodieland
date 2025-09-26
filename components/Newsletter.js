export default function Newsletter() {
  return (
    <section className="py-20 bg-gradient-to-br from-orange-500 to-green-500">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          Join Our Foodie Newsletter
        </h2>
        <p className="text-xl text-orange-100 mb-8">
          Get weekly recipes, cooking tips, and exclusive content delivered straight to your inbox
        </p>

        <div className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/30"
            />
            <button className="bg-white text-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>

        <p className="text-orange-100 text-sm mt-6">
          Join 50,000+ food lovers who never miss a recipe!
        </p>
      </div>
    </section>
  );
}