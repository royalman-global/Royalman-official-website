import React from "react";
import { Link } from "react-router-dom";
import { products } from "../Data/products";

// Full-width rows, one per product, with its direct link.
const ProductCards = () => (
  <ul className="border-t border-ink">
    {products.map((p) => (
      <li key={p.slug} className="grid gap-5 border-b border-line py-8 md:grid-cols-[1fr_1.5fr_14rem] md:items-center">
        <h2 className="text-3xl font-bold tracking-tight"><Link to={`/products/${p.slug}`} className="hover:text-brandTwo">{p.name}</Link></h2>
        <p className="text-lg leading-8 text-slate">{p.description}</p>
        <div className="flex flex-wrap gap-3 md:flex-col">
          <a href={p.download.url} target="_blank" rel="noreferrer" className="btn-main">{p.download.label}</a>
          <Link to={`/products/${p.slug}`} className="btn border border-ink hover:bg-ink hover:text-white">How to use it</Link>
        </div>
      </li>
    ))}
  </ul>
);

export default ProductCards;
