import React from "react";

const quotes = [
  ["John Samuel", "Owner, J.E.S Aluminium Services", "Our old website was outdated and difficult to navigate, but they created a stunning, user-friendly design that truly reflects our brand. Within the first month, we saw a 50% increase in conversions."],
  ["Ace Nkechi Agbah", "Founder and CEO, Kechmelon Deliciousness", "They took care of everything from start to finish, and the results have been phenomenal. Our bounce rates dropped significantly, and we’re now ranking higher on Google."],
  ["Charles David", "CEO, Charlgry Devia", "The new design is sleek, mobile-friendly, and optimized for SEO. We’ve seen a noticeable increase in online orders and customer engagement since the launch."],
];

const Testimonials = () => (
  <section className="section bg-paper">
    <div className="wrap">
      <h2 className="h-section">What clients say</h2>
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {quotes.map(([name, role, quote]) => (
          <figure key={name} className="flex flex-col">
            <blockquote className="flex-1 text-lg leading-8">“{quote}”</blockquote>
            <figcaption className="mt-5 border-l-4 border-brandOne pl-3">
              <span className="block font-bold">{name}</span>
              <span className="text-slate">{role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
