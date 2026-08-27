const About = ({ onExploreClick }) => (
  <section className="section about-section" id="about"><div className="container about-grid">
    <div className="about-image"><img src="/images/shoes.png.png" alt="Nike shoe showing its layered sole and breathable upper" /><span>EST.<br /><strong>2026</strong></span></div>
    <div className="about-copy"><p className="eyebrow">THE HOUSE OF MOTION</p><h2>Built for<br /><em>every step.</em></h2><p>We believe the best shoes disappear into your day. Every pair is designed around the moments that matter: a clear head, a long walk, a little extra confidence.</p><div className="feature-list"><span><strong>01</strong> Thoughtful materials</span><span><strong>02</strong> Comfort in motion</span><span><strong>03</strong> Designed to last</span></div><button className="button button-dark" type="button" onClick={onExploreClick}>Our approach <span aria-hidden="true">↗</span></button></div>
  </div></section>
);
export default About;
