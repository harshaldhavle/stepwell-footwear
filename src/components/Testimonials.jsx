const testimonials = [
  ["Maya R.", "These shoes are extremely comfortable and look even better in person. The fit is perfect.", "5.0"],
  ["Daniel K.", "I wore them through a full travel day and forgot I had new shoes on. That says everything.", "4.9"],
  ["Priya S.", "The design is clean enough for the office and comfortable enough for the walk home.", "4.9"]
];

const Testimonials = () => <section className="section testimonials-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">FROM THE COMMUNITY</p><h2>Good shoes.<br /><em>Good company.</em></h2></div><span className="quote-mark" aria-hidden="true">“</span></div><div className="testimonial-grid">{testimonials.map(([name, quote, rating]) => <article className="testimonial" key={name}><div className="stars" aria-label={`${rating} out of 5 stars`}>★★★★★</div><p>“{quote}”</p><strong>{name}</strong><span>Verified customer</span></article>)}</div></div></section>;
export default Testimonials;
