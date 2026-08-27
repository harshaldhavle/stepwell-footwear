import "./App.css";
import HeroSection from "./components/hero";
import Navigation from "./components/Navigation";
import FeaturedProducts from "./components/FeaturedProducts";
import Categories from "./components/Categories";
import About from "./components/About";
import WhyChooseUs from "./components/WhyChooseUs";
import PromoBanner from "./components/PromoBanner";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import { useState } from "react";

const App = () => {
    const [cartCount, setCartCount] = useState(0);
    const [cartMessage, setCartMessage] = useState("");
    const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    const handleAddToCart = (product) => { setCartCount((count) => count + 1); setCartMessage(`${product.name} added to your bag.`); window.setTimeout(() => setCartMessage(""), 3000); };
    return <div className="app-shell">
        <Navigation cartCount={cartCount} />
        {cartMessage && <div className="cart-toast" role="status">{cartMessage}</div>}
        <main><HeroSection onShopClick={() => scrollTo("shop")} onExploreClick={() => scrollTo("categories")} /><FeaturedProducts onAddToCart={handleAddToCart} /><Categories /><About onExploreClick={() => scrollTo("categories")} /><WhyChooseUs /><PromoBanner onShopClick={() => scrollTo("shop")} /><Testimonials /><FAQ /><Contact /><Newsletter /></main>
        <Footer />
    </div>;
};
export default App;
