const categories = [
  { name: "Running", detail: "Light / fast / focused", image: "/images/nikesport.png" },
  { name: "Training", detail: "Strong / steady / ready", image: "/images/nike.png.png" },
  { name: "Lifestyle", detail: "Easy / everyday / yours", image: "/images/sportwear.png" },
  { name: "Casual", detail: "Clean / classic / comfortable", image: "/images/react.png" }
];

const Categories = () => (
  <section className="section categories-section" id="categories">
    <div className="container"><div className="section-heading"><div><p className="eyebrow">FIND YOUR FIT</p><h2>Every pace has<br /><em>a pair.</em></h2></div><p className="section-note">From first coffee to final mile, find the shape that fits the way you live.</p></div>
      <div className="category-grid">{categories.map((category) => <a className="category-card" href="#shop" key={category.name}><img src={category.image} alt="" /><div><span>{category.detail}</span><h3>{category.name}</h3><strong>Explore category ↗</strong></div></a>)}</div>
    </div>
  </section>
);

export default Categories;
