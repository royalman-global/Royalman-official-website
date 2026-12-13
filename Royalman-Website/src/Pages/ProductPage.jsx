import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { products } from "../Data/products";
import { EMAIL, WHATSAPP_LINK } from "../Data/contact";

const button = "inline-block rounded-lg bg-brandOne text-white font-bold px-6 py-3 hover:bg-brandTwo transition duration-300";

const ProductPage = () => {
  const { slug } = useParams();
  const p = products.find((item) => item.slug === slug);
  if (!p) return <Navigate to="/products" replace />;

  return (
    <>
      <Helmet>
        <title>{`${p.name} | Royalman Digital Concept`}</title>
        <meta name="description" content={p.tagline} />
        <link rel="canonical" href={`/products/${p.slug}`} />
      </Helmet>
      <div className="bg-gray-950 text-white text-center px-5 pt-32 pb-14">
        <h1 className="text-3xl lg:text-5xl font-extrabold">{p.name}</h1>
        <p className="max-w-2xl mx-auto mt-4 mb-6">{p.tagline}</p>
        <a href={p.site} target="_blank" rel="noreferrer" className={button}>
          Visit {p.name}
        </a>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-10 text-gray-700">
        <p className="text-lg leading-8">{p.description}</p>

        <h2 className="text-2xl font-bold text-brandTwo mt-10 mb-3">What you get</h2>
        <ul className="list-disc pl-6 space-y-1">
          {p.services.map((s) => <li key={s}>{s}</li>)}
        </ul>

        <h2 className="text-2xl font-bold text-brandTwo mt-10 mb-3">Download</h2>
        <p className="mb-4">{p.download.note}</p>
        <a href={p.download.url} target="_blank" rel="noreferrer" className={button}>
          {p.download.label}
        </a>

        <h2 className="text-2xl font-bold text-brandTwo mt-10 mb-3">How to use it</h2>
        {p.tutorials.map((t) => (
          <div key={t.title} className="mb-6">
            <h3 className="text-lg font-bold mb-2">{t.title}</h3>
            <ol className="list-decimal pl-6 space-y-1">
              {t.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div>
        ))}

        <p className="mt-10 border-t pt-6">
          Need help? <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="text-brandTwo font-bold underline">WhatsApp us</a>
          {" "}or email <a href={`mailto:${EMAIL}`} className="text-brandTwo underline">{EMAIL}</a>.
          {p.help && <> You can also visit the <a href={p.help} target="_blank" rel="noreferrer" className="text-brandTwo underline">{p.name} help page</a>.</>}
        </p>
        <p className="mt-4"><Link to="/products" className="text-brandTwo underline">See all products</Link></p>
      </div>
    </>
  );
};

export default ProductPage;
