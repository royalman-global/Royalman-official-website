import React from "react";
import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import routes from "./routes";
import { products } from "./Data/products";
import posts from "./Components/BlogPage/Posts.json";

export const paths = [
  "/", "/about", "/services", "/products", "/blog", "/privacypolicy", "/termsofservice", "/consultationconfirmed",
  ...products.map((p) => `/products/${p.slug}`),
  ...posts.map((p) => `/blog/${p.slug}`),
];

export function render(url) {
  const context = {};
  return new Promise((resolve, reject) => {
    let html = "";
    const sink = new Writable({
      write(chunk, _, done) { html += chunk; done(); },
      final(done) { resolve({ html, helmet: context.helmet }); done(); },
    });
    const { pipe } = renderToPipeableStream(
      <HelmetProvider context={context}>
        <StaticRouter location={url}>
          <Routes>{routes}</Routes>
        </StaticRouter>
      </HelmetProvider>,
      { onAllReady: () => pipe(sink), onError: reject }
    );
  });
}
