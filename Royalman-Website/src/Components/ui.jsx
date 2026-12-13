import React from "react";
import { Helmet } from "react-helmet-async";
import { ask } from "../Data/contact";
import Waves from "./Waves";

export const Seo = ({ title, description, path }) => (
  <Helmet>
    <title>{title ? `${title} | Royalman Digital Concept` : "Royalman Digital Concept"}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={`https://rdc.royalmancloud.com${path}`} />
  </Helmet>
);

export const PageHeader = ({ title, text, children }) => (
  <header className="relative isolate overflow-hidden bg-gradient-to-br from-ink via-brandTwo to-ink text-white">
    <Waves className="opacity-60" />
    <div className="wrap relative py-14 md:py-20">
      <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl">{title}</h1>
      {text && <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">{text}</p>}
      {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
    </div>
  </header>
);

export const Cta = () => (
  <section className="bg-brandOne">
    <div className="wrap flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between">
      <h2 className="max-w-xl text-3xl font-bold tracking-tight md:text-4xl">Tell us what you need. We will tell you the price.</h2>
      <a href={ask("Hello Royalman, I want to ask about your services.")} target="_blank" rel="noreferrer" className="btn-blue shrink-0">
        Message us on WhatsApp
      </a>
    </div>
  </section>
);
