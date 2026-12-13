import React from "react";
import { Helmet } from "react-helmet-async";
import ProductCards from "../Components/ProductCards";
import { WHATSAPP_LINK } from "../Data/contact";

const ProductsPage = () => (
  <>
    <Helmet>
      <title>Products and Services | Royalman Digital Concept</title>
      <meta name="description" content="Royalman Cloud, Royal Inventra, Wealthora Bet, Royal Chat and Royal-VPN: descriptions, downloads and tutorials." />
      <link rel="canonical" href="/products" />
    </Helmet>
    <div className="bg-gray-950 text-white text-center px-5 pt-32 pb-14">
      <h1 className="text-3xl lg:text-5xl font-extrabold">What We Offer</h1>
      <p className="max-w-2xl mx-auto mt-4">
        Royalman Digital Concept builds websites, online stores and mobile apps, and runs the products below.
      </p>
    </div>
    <ProductCards />
    <p className="text-center px-5 pb-14 text-gray-700">
      Need a website or app built for you?{" "}
      <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="text-brandTwo font-bold underline">
        Message us on WhatsApp
      </a>
      .
    </p>
  </>
);

export default ProductsPage;
