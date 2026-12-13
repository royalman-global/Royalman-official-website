import React from "react";
import { FaSearch } from "react-icons/fa";
import PriceList from "../PriceList";
import { serviceGroups } from "../../Data/services";

export const SEO_SCAN = "https://royalmancloud.com/seo-scan";

const SeoSection = () => (
  <section className="section bg-paper" id="seo">
    <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <h2 className="h-section">SEO: be found when customers search</h2>
        <p className="lead">
          We fix what stops your website showing up, set up Google Search Console and Maps, and send your pages to Bing, which ChatGPT search uses.
        </p>
        <a href={SEO_SCAN} target="_blank" rel="noreferrer" className="btn-blue mt-8">
          <FaSearch aria-hidden="true" /> Check my website free
        </a>
        <p className="mt-3 text-slate">Takes about a minute and gives you a score out of 100.</p>
      </div>
      <PriceList items={serviceGroups.find((g) => g.title === "SEO and Google").items} />
    </div>
  </section>
);

export default SeoSection;
