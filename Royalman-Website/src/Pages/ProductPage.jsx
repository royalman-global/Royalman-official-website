import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { PageHeader, Seo } from "../Components/ui";
import { products } from "../Data/products";
import { EMAIL, ask } from "../Data/contact";

const ProductPage = () => {
  const { slug } = useParams();
  const p = products.find((item) => item.slug === slug);
  if (!p) return <Navigate to="/products" replace />;

  return (
    <>
      <Seo title={p.name} description={p.tagline} path={`/products/${p.slug}`} />
      <PageHeader title={p.name} text={p.tagline}>
        <a href={p.download.url} target="_blank" rel="noreferrer" className="btn-main">{p.download.label}</a>
        {p.site !== p.download.url && <a href={p.site} target="_blank" rel="noreferrer" className="btn-line">Visit website</a>}
      </PageHeader>

      <div className="wrap grid gap-12 py-12 md:py-20 lg:grid-cols-[2fr_1fr]">
        <div>
          <p className="max-w-2xl text-xl leading-9">{p.description}</p>
          <h2 className="mt-14 text-3xl font-bold tracking-tight">How to use it</h2>
          {p.tutorials.map((t) => (
            <section key={t.title} className="mt-8">
              <h3 className="mb-4 text-xl font-bold">{t.title}</h3>
              <ol className="max-w-2xl border-t border-ink">
                {t.steps.map((s, i) => (
                  <li key={s} className="flex gap-5 border-b border-line py-3 leading-7">
                    <span className="w-6 shrink-0 font-display text-xl font-extrabold text-brandOne">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <aside className="space-y-8 self-start rounded-3xl bg-paper p-7">
          <div>
            <h2 className="text-xl font-bold">What you get</h2>
            <ul className="mt-4 space-y-3">
              {p.services.map((s) => <li key={s} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 bg-brandOne" />{s}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold">Download</h2>
            <p className="mt-2 text-slate">{p.download.note}</p>
            <a href={p.download.url} target="_blank" rel="noreferrer" className="btn-blue mt-4">{p.download.label}</a>
          </div>
          <div>
            <h2 className="text-xl font-bold">Need help?</h2>
            <p className="mt-2"><a className="link" href={ask(`Hello, I need help with ${p.name}.`)} target="_blank" rel="noreferrer">Ask on WhatsApp</a></p>
            <p className="mt-2 break-all"><a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            {p.help && <p className="mt-2"><a className="link" href={p.help} target="_blank" rel="noreferrer">Help page</a></p>}
          </div>
        </aside>
      </div>
      <div className="wrap pb-16"><Link to="/products" className="link">See all products</Link></div>
    </>
  );
};

export default ProductPage;
