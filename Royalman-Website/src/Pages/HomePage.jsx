import React from "react";
import { Link } from "react-router-dom";
import Switchboard from "../Components/Home/Switchboard";
import HowWeWork from "../Components/Home/HowWeWork";
import Testimonials from "../Components/Home/Testimonials";
import Faq from "../Components/Home/Faq";
import SeoSection from "../Components/Home/Seo";
import Doctor from "../Components/Home/Doctor";
import Packages from "../Components/LandingPage/Packages";
import PriceList from "../Components/PriceList";
import { Cta, Seo } from "../Components/ui";
import { serviceGroups } from "../Data/services";

const popular = ["CAC Business Name registration", "Business email setup", "One-page business website", "Domain names", "Web hosting", "US and Canada phone numbers"];

const HomePage = () => (
  <>
    <Seo title="Websites and SEO in Abuja" description="Royalman Digital Concept, Abuja: websites, SEO, apps, domains, hosting, CAC registration and our own software products." path="/" />
    <Switchboard />
    <SeoSection />
    <Doctor />
    <section className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="h-section">Services with clear prices</h2>
          <p className="lead">Order on WhatsApp, or open the service and do it yourself.</p>
          <Link to="/services" className="btn-blue mt-8">See all services</Link>
        </div>
        <PriceList items={serviceGroups.flatMap((g) => g.items).filter((s) => popular.includes(s.name))} />
      </div>
    </section>
    <Packages />
    <HowWeWork />
    <Testimonials />
    <Faq />
    <Cta />
  </>
);

export default HomePage;
