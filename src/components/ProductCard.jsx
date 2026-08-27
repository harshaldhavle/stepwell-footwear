const ProductCard = ({ product, onAddToCart }) => (
  <article className="product-card">
    <div className="product-image-wrap">
      <span className="product-label">{product.label}</span>
      <button className="wishlist" type="button" aria-label={`Add ${product.name} to wishlist`}>♡</button>
      <img src={product.image} alt={product.name} />
    </div>
    <div className="product-info">
      <div className="product-heading"><h3>{product.name}</h3><strong>{product.price}</strong></div>
      <p>{product.description}</p>
      <div className="product-footer">
        <span className="rating" aria-label={`${product.rating} out of 5 stars`}>★ {product.rating}</span>
        <button className="add-button" type="button" onClick={() => onAddToCart(product)}>Add to cart <span aria-hidden="true">+</span></button>
      </div>
    </div>
  </article>
);

export default ProductCard;
