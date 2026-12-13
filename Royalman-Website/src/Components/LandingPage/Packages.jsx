import React from 'react';
import { ask } from '../../Data/contact';

// Prices match royalmancloud.com/services and /school-websites. Change them here when they change there.
const packages = [
  {
    title: "One-Page Website",
    subtitle: "A clean site customers can find and trust",
    price: "₦35,000",
    features: [
      "Your services, prices, photos and location",
      "Designed for phones first",
      "WhatsApp chat button and click-to-call",
      "Google Maps location",
      "Free HTTPS",
      "2 rounds of changes",
      "First month of hosting included",
    ],
    ready: "Usually ready in 5 working days",
  },
  {
    title: "Get Your Business Online",
    subtitle: "Website, email, Google Maps and WhatsApp in one",
    price: "₦55,000",
    features: [
      "Everything in the One-Page Website",
      "Business email, up to 5 mailboxes",
      "Google Maps listing",
      "WhatsApp link and QR code for your shop",
      "First month of hosting included",
    ],
    ready: "Usually ready in 7 working days",
  },
  {
    title: "School Website",
    subtitle: "Admissions, news and a website your staff can update",
    price: "₦150,000",
    features: [
      "Online admission form",
      "Admin dashboard and staff accounts",
      "News, announcements and photo gallery",
      "Your school's name, crest and colours",
      "Short training for your staff",
      "First month of hosting included",
    ],
    ready: "Ready within 3 days of receiving your details",
  },
];

const Packages = () => (
  <section className="section bg-ink text-white">
    <div className="wrap">
      <h2 className="h-section">Website packages</h2>
      <p className="lead !text-white/75">One-time prices in naira. After the first month, hosting is ₦2,500 a month. A domain name is paid separately, each year.</p>
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {packages.map((pkg, i) => (
          <div key={pkg.title} className={`flex flex-col rounded-3xl p-8 ${i === 1 ? "bg-brandTwo" : "border border-white/20"}`}>
            <h3 className="text-2xl font-bold">{pkg.title}</h3>
            <p className="mt-2 text-white/75">{pkg.subtitle}</p>
            <p className="my-6 font-display text-5xl font-extrabold tracking-tight text-brandOne">{pkg.price}</p>
            <ul className="mb-8 flex-1">
              {pkg.features.map((feature) => <li key={feature} className="border-t border-white/15 py-2.5">{feature}</li>)}
            </ul>
            <p className="mb-5 text-white/75">{pkg.ready}</p>
            <a href={ask(`Hello Royalman, I want the ${pkg.title} package.`)} target="_blank" rel="noreferrer" className="btn-main">Order on WhatsApp</a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Packages;
