const HeroSection = ({ onShopClick, onExploreClick }) => (
  <section className="hero" id="home">
    <div className="container hero-grid">
      <div className="hero-copy reveal">
        <p className="eyebrow">THE EVERYDAY PERFORMANCE EDIT</p>
        <h1>Your feet deserve the best.</h1>
        <p className="hero-description">Purpose-built comfort, considered materials, and effortless style for every place your day takes you.</p>
        <div className="hero-actions">
          <button className="button button-primary" type="button" onClick={onShopClick}>Shop now <span aria-hidden="true">↗</span></button>
          <button className="button button-ghost" type="button" onClick={onExploreClick}>Explore collection</button>
        </div>
        <div className="hero-meta"><span><strong>4.9/5</strong> from 2,000+ walkers</span><span className="meta-divider" aria-hidden="true" /><span>Free delivery over $75</span></div>
      </div>
      <div className="hero-visual reveal reveal-delay"><div className="hero-orbit" aria-hidden="true" /><div className="hero-tag">NEW<br /><strong>DROP 01</strong></div><img src="/images/shoes.png.png" alt="White and red Nike running shoe" /><div className="hero-caption"><span>01 / 04</span><span>Built to move</span></div></div>
    </div>
  </section>
);
export default HeroSection;