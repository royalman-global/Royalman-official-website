import React from "react";
import { Link } from "react-router-dom";
import { products } from "../Data/products";

const ProductCards = () => (
  <div className="w-full px-5 md:px-10 lg:px-20 py-12">
    <h2 className="text-center text-2xl lg:text-4xl font-bold text-gray-700 mb-8">
      Our Products and Services
    </h2>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
      {products.map((p) => (
        <div key={p.slug} className="flex flex-col rounded-xl shadow-lg border p-6">
          <h3 className="text-xl font-bold text-brandTwo">{p.name}</h3>
          <p className="text-gray-700 mt-2 mb-5 flex-1">{p.tagline}</p>
          <Link
            to={`/products/${p.slug}`}
            className="self-start rounded-lg bg-brandOne text-white font-bold px-5 py-2 hover:bg-brandTwo transition duration-300"
          >
            Details and tutorials
          </Link>
        </div>
      ))}
    </div>
  </div>
);

export default ProductCards;
