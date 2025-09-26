import Header from '../components/Header';
import Hero from '../components/Hero';
import FeaturedRecipes from '../components/FeaturedRecipes';
import About from '../components/About';
import Categories from '../components/Categories';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <FeaturedRecipes />
      <About />
      <Categories />
      <Newsletter />
      <Footer />
    </div>
  );
}