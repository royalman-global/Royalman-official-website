import React from "react";
import ProductCards from "../Components/ProductCards";
import { Cta, PageHeader, Seo } from "../Components/ui";

const values = [
  ["Clear prices", "Prices are in naira and shown before you pay."],
  ["Made for your business", "Each custom website reflects your brand and the way you work."],
  ["We run what we build", "Our own products are live, so we know what it takes to keep software working."],
];

const AboutUsPage = () => (
  <>
    <Seo title="About us" description="Royalman Digital Concept is a technology company in Abuja, Nigeria, that builds websites, apps and its own software products." path="/about" />
    <PageHeader title="A technology company from Abuja" text="Royalman Digital Concept builds websites and apps for businesses, and runs its own software products. Registered with CAC, BN 8040965." />
    <section className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
        <h2 className="h-section">Our mission</h2>
        <div>
          <p className="max-w-2xl text-2xl leading-10">To give businesses websites and software that look good and bring real results.</p>
          <dl className="mt-12 border-t border-ink">
            {values.map(([name, text]) => (
              <div key={name} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[14rem_1fr]">
                <dt className="text-lg font-bold">{name}</dt>
                <dd className="text-slate">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
    <section className="section bg-paper">
      <div className="wrap">
        <h2 className="h-section mb-10">What we have built</h2>
        <ProductCards />
      </div>
    </section>
    <Cta />
  </>
);

export default AboutUsPage;
