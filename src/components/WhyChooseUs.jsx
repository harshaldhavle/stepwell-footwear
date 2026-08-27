const features = [
  ["✦", "Premium quality", "High-quality materials and durable construction."],
  ["◌", "All-day comfort", "Designed for comfortable everyday movement."],
  ["↗", "Modern design", "Stylish shoes made for modern lifestyles."],
  ["⌁", "Fast delivery", "Reliable delivery and an easy shopping experience."]
];

const WhyChooseUs = () => <section className="section features-section"><div className="container"><div className="section-heading centered"><div><p className="eyebrow">WHY WALK ANYWHERE ELSE?</p><h2>The details make<br /><em>the difference.</em></h2></div></div><div className="feature-grid">{features.map(([icon, title, text]) => <article className="feature-card" key={title}><span className="feature-icon" aria-hidden="true">{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>;
export default WhyChooseUs;
