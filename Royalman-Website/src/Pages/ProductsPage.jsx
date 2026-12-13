import React from "react";
import ProductCards from "../Components/ProductCards";
import { Cta, PageHeader, Seo } from "../Components/ui";

const ProductsPage = () => (
  <>
    <Seo title="Products" description="Royalman Cloud, Royal Inventra, Wealthora Bet, Royal Chat, Royal-VPN and FraudShield AI: descriptions, downloads and tutorials." path="/products" />
    <PageHeader title="Our products" text="Software we built and run ourselves. Open one, download it, or learn how to use it." />
    <div className="wrap py-12 md:py-16"><ProductCards /></div>
    <Cta />
  </>
);

export default ProductsPage;
