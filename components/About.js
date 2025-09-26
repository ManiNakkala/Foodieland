export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-bold text-gray-900">
              Welcome to Our 
              <span className="text-orange-500"> Culinary</span> Journey
            </h2>
            <p className="text-lg text-gray-600">
              At Foodieland, we believe that cooking brings people together. Our platform is designed 
              to inspire home cooks of all levels to explore new flavors, master classic techniques, 
              and create memorable meals for their loved ones.
            </p>
            <p className="text-lg text-gray-600">
              Whether you're a beginner looking to learn the basics or an experienced chef seeking 
              new inspiration, you'll find everything you need right here.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <span className="text-2xl">❤️</span>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Made with Love</h3>
                  <p className="text-gray-600">Every recipe is carefully crafted and tested by our community.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <span className="text-2xl">🌍</span>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Global Community</h3>
                  <p className="text-gray-600">Connect with food lovers from around the world.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <span className="text-2xl">🏆</span>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Award Winning</h3>
                  <p className="text-gray-600">Recognized as the best food community platform.</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <img
              src="https://images.pexels.com/photos/4259707/pexels-photo-4259707.jpeg"
              alt="Chef cooking in kitchen"
              className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}