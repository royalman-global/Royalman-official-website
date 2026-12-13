import React from 'react';
import { FaRegCheckCircle, FaMobileAlt, FaStore, FaSchool } from 'react-icons/fa';
import { WHATSAPP_LINK } from '../../Data/contact';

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
    icon: FaMobileAlt,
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
    icon: FaStore,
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
    icon: FaSchool,
  },
];

const orderLink = (title) =>
  `${WHATSAPP_LINK}?text=${encodeURIComponent(`Hello Royalman, I want the ${title} package.`)}`;

const Packages = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
        Website Packages
      </h2>
      <p className="text-center text-gray-600 mb-8">
        One-time prices in naira. After the first month, hosting is ₦2,500 a month. A domain name is paid separately, each year.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map(({ icon: Icon, ...pkg }) => (
          <div key={pkg.title} className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center">
            <Icon className="text-brandOne text-3xl mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{pkg.title}</h3>
            <p className="text-gray-600 mb-4">{pkg.subtitle}</p>
            <p className="text-3xl font-bold text-brandTwo mb-4">{pkg.price}</p>
            <ul className="text-left text-gray-700 mb-4 flex-1">
              {pkg.features.map((feature) => (
                <li key={feature} className="mb-2 flex items-start">
                  <FaRegCheckCircle className="text-brandOne mr-2 mt-1 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <p className="text-gray-600 mb-4">{pkg.ready}</p>
            <a
              href={orderLink(pkg.title)}
              target="_blank"
              rel="noreferrer"
              className="bg-brandOne hover:bg-brandTwo text-white font-bold py-2 px-6 rounded-full shadow-md transition duration-300"
            >
              Order on WhatsApp
            </a>
          </div>
        ))}
      </div>
      <p className="text-center mt-10 text-gray-700">
        Need an online shop, a mobile app or something else?{" "}
        <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="text-brandTwo font-bold underline">
          Ask us for a quote
        </a>
        .
      </p>
    </div>
  );
};

export default Packages;
