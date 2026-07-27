import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import Categories from "../../components/Categories/Categories";
import FeaturedRestaurants from "../../components/FeaturedRestaurants/FeaturedRestaurants";
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";
import Footer from "../../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedRestaurants />
      <WhyChooseUs />
      <Footer />
    </>
  );
}

export default Home;