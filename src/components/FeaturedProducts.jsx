import ProductCard from "./ProductCard";

const products = [
  { id: 1, name: "Air Max Runner", description: "Responsive cushioning for daily miles.", category: "Running", price: "$120", rating: "4.9", label: "Best seller", image: "/images/shoes.png.png" },
  { id: 2, name: "Urban Street Pro", description: "Street-ready structure with a soft step.", category: "Lifestyle", price: "$110", rating: "4.8", label: "New", image: "/images/react.png" },
  { id: 3, name: "Air Zoom Sport", description: "Lightweight energy for your active days.", category: "Training", price: "$135", rating: "4.7", label: "Performance", image: "/images/nikesport.png" },
  { id: 4, name: "Classic Everyday", description: "Clean lines and all-day versatility.", category: "Casual", price: "$95", rating: "4.9", label: "Essential", image: "/images/sportwear.png" }
];

const FeaturedProducts = ({ onAddToCart }) => (
  <section className="section products-section" id="shop">
    <div className="container">
      <div className="section-heading"><div><p className="eyebrow">THE ROTATION</p><h2>Made for your<br /><em>daily rhythm.</em></h2></div><a className="text-link" href="#categories">View all products <span aria-hidden="true">↗</span></a></div>
      <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />)}</div>
    </div>
  </section>
);

export default FeaturedProducts;
