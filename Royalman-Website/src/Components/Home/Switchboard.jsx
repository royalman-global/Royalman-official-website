import React, { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../../Data/products";
import { FaCheck } from "react-icons/fa";
import Backdrop from "../Backdrop";
import { ask } from "../../Data/contact";

// The hero is the catalogue: pick a product name, see what it is.
const Switchboard = () => {
  const [slug, setSlug] = useState(products[0].slug);
  const p = products.find((x) => x.slug === slug);

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-ink via-brandTwo to-ink text-white">
      <Backdrop />
      <div className="wrap relative pb-16 pt-14 md:pb-24 md:pt-20">
        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
          Websites, SEO and software that Nigerian businesses run on.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
          Get your business online from <strong className="text-brandOne">₦35,000</strong>. We run our own products, and the same team is ready to build yours.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={ask("Hello Royalman, I want a website for my business.")} target="_blank" rel="noreferrer" className="btn-main !px-8 !py-4 text-lg">Get my website</a>
          <Link to="/services" className="btn-line !px-8 !py-4 text-lg">See all prices</Link>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 font-semibold text-white/90">
          {["Registered with CAC, BN 8040965", "Pay in naira", "Free consultation"].map((point) => (
            <li key={point} className="flex items-center gap-2"><FaCheck aria-hidden="true" className="text-brandOne" />{point}</li>
          ))}
        </ul>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <ul>
            {products.map((x) => {
              const on = x.slug === slug;
              return (
                <li key={x.slug} className="border-t border-white/20 last:border-b">
                  <button type="button" onClick={() => setSlug(x.slug)} onMouseEnter={() => setSlug(x.slug)} aria-pressed={on}
                    className={`flex w-full items-center justify-between py-3 text-left font-display text-2xl font-bold md:text-3xl ${on ? "text-brandOne" : "text-white hover:text-brandOne"}`}>
                    {x.name}
                    <span aria-hidden="true" className={`h-3 w-3 shrink-0 rounded-full ${on ? "bg-brandOne" : "border border-white/50"}`} />
                  </button>
                </li>
              );
            })}
          </ul>
          <div aria-live="polite" className="flex flex-col rounded-3xl bg-white p-7 text-ink md:p-10">
            <h2 className="text-3xl font-bold tracking-tight">{p.name}</h2>
            <p className="mt-3 text-lg leading-8 text-slate">{p.tagline}</p>
            <ul className="mb-8 mt-6 space-y-3">
              {p.services.slice(0, 3).map((s) => <li key={s} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 bg-brandOne" />{s}</li>)}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3">
              <a href={p.download.url} target="_blank" rel="noreferrer" className="btn-main">{p.download.label}</a>
              <Link to={`/products/${p.slug}`} className="btn border border-ink hover:bg-ink hover:text-white">How to use it</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Switchboard;
