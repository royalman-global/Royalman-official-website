import React from "react";
import { Link } from "react-router-dom";
import { PageHeader, Seo } from "../Components/ui";

const NotFoundPage = () => (
  <>
    <Seo title="Page not found" description="This page does not exist." path="/" />
    <PageHeader title="That page is not here" text="The link may be old. Start again from the home page or look through our products.">
      <Link to="/" className="btn-main">Go to home</Link>
      <Link to="/products" className="btn-line">See products</Link>
    </PageHeader>
  </>
);

export default NotFoundPage;
