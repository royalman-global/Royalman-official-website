import React from "react";
import Blog from "../Components/BlogPage/Blog";
import { PageHeader, Seo } from "../Components/ui";

const BlogPage = () => (
  <>
    <Seo title="Blog" description="Articles from Royalman Digital Concept about websites and doing business online." path="/blog" />
    <PageHeader title="Blog" text="Articles about websites and doing business online." />
    <Blog />
  </>
);

export default BlogPage;
