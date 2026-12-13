import React from "react";
import PriceList from "../Components/PriceList";
import Packages from "../Components/LandingPage/Packages";
import { Cta, PageHeader, Seo } from "../Components/ui";
import { serviceGroups } from "../Data/services";

const id = (title) => title.toLowerCase().replace(/[^a-z]+/g, "-");
const jump = (e, target) => {
  e.preventDefault();
  document.getElementById(target)?.scrollIntoView();
};

const ServicesPage = () => (
  <>
    <Seo title="Services and prices" description="Websites, CAC registration, business email, SEO, domains, hosting and repairs, with prices in naira." path="/services" />
    <PageHeader title="Services and prices" text="Everything we do for businesses, with prices in naira.">
      {serviceGroups.map((g) => <a key={g.title} href={`#${id(g.title)}`} onClick={(e) => jump(e, id(g.title))} className="btn-line !py-2 text-sm">{g.title}</a>)}
    </PageHeader>
    {serviceGroups.map((g) => (
      <section key={g.title} id={id(g.title)} className="scroll-mt-16 py-12 md:py-16">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{g.title}</h2>
            <p className="mt-3 text-lg text-slate">{g.intro}</p>
          </div>
          <PriceList items={g.items} />
        </div>
      </section>
    ))}
    <Packages />
    <Cta />
  </>
);

export default ServicesPage;
