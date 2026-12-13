import React from "react";

const faqs = [
  ["What is included in the website packages?", "The One-Page Website (₦35,000) gives you a phone-friendly page with your services, prices, photos, map and WhatsApp button. Get Your Business Online (₦55,000) adds business email, a Google Maps listing and a WhatsApp link with QR code. The School Website (₦150,000) adds online admission, an admin dashboard, news and a gallery."],
  ["How long does a website take?", "A one-page website is usually ready in 5 working days, the business package in 7 working days, and a school website within 3 days of receiving your details and photos. Other projects get a timeline with their quote."],
  ["What happens if I am not happy with the design?", "We offer a 30-day money-back guarantee. If you’re not satisfied with the final website within 30 days of launch, let us know and we’ll provide a full refund."],
  ["Do I need to provide my own content and images?", "Yes, you provide your text, pictures and logo. We can help write text that works well on Google and find extra images if needed."],
  ["Will my website work on phones?", "Yes. Every website we make is designed for phones, tablets and computers."],
];

const Faq = () => (
  <section className="section">
    <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
      <h2 className="h-section">Common questions</h2>
      <div className="border-t border-ink">
        {faqs.map(([q, answer]) => (
          <details key={q} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold">
              {q}
              <span aria-hidden="true" className="text-2xl text-brandOne group-open:rotate-45">+</span>
            </summary>
            <p className="pb-6 leading-8 text-slate">{answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;
