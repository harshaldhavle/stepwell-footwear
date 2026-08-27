import { useState } from "react";

const questions = [
  ["What sizes are available?", "We offer a wide range of sizes across our collections. Each product page includes a detailed size guide."],
  ["How long does delivery take?", "Orders are generally delivered within 3 to 5 business days. The estimated delivery period is shown during checkout."],
  ["Can I return my shoes?", "Yes. Eligible products can be returned within 30 days in their original, unworn condition."],
  ["How do I choose the right size?", "Measure your foot at the end of the day and compare it with our size guide before placing your order."],
  ["Are the shoes suitable for everyday use?", "Many of our lifestyle and casual models are designed specifically for everyday comfort."],
  ["How can I contact support?", "Send us a message through the Contact section and our team will get back to you during business hours."]
];

const FAQ = () => { const [openIndex, setOpenIndex] = useState(0); return <section className="section faq-section" id="faq"><div className="container faq-grid"><div><p className="eyebrow">NEED TO KNOW</p><h2>Questions,<br /><em>answered.</em></h2><p className="faq-intro">A little clarity goes a long way. Find the essentials below.</p></div><div className="faq-list">{questions.map(([question, answer], index) => <div className={`faq-item ${openIndex === index ? "is-open" : ""}`} key={question}><button type="button" aria-expanded={openIndex === index} onClick={() => setOpenIndex(openIndex === index ? -1 : index)}><span>{question}</span><strong aria-hidden="true">{openIndex === index ? "−" : "+"}</strong></button><div className="faq-answer"><p>{answer}</p></div></div>)}</div></div></section>; };
export default FAQ;
