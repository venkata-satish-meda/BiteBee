
import Navbar from "../components/common/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import cartIcon from "/src/assets/icons/shopping_cart.png";
import HeroSection from "../components/home/HeroSection";
import OrderGuide from "../components/home/OrderGuide";
import PopularFood from "../components/home/PopularFood";

function home() {
  return (
    <div className="home">
      <Navbar />
      <HeroSection />
      <OrderGuide />
      <PopularFood />
    </div>
  );
}

export default home;
