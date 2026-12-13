import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import posts from "./Posts.json";
import ShareButton from "./ShareButton";
import { PageHeader, Seo } from "../ui";

const BlogDetails = () => {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <Navigate to="/blog" replace />;

  return (
    <article>
      <Seo title={post.title} description={post.content.replace(/<[^>]*>/g, " ").trim().slice(0, 150)} path={`/blog/${post.slug}`} />
      <PageHeader title={post.title} text={`${post.author}, ${post.date}`} />
      <div className="wrap py-12">
        <div className="mx-auto max-w-3xl">
          <img src={post.image.replace("/upload/", "/upload/f_auto,q_auto,w_1400/")} alt="" className="mb-8 w-full rounded-3xl object-cover" />
          <div className="doc" dangerouslySetInnerHTML={{ __html: post.content }} />
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <Link to="/blog" className="link">All articles</Link>
            <ShareButton url={`https://rdc.royalmancloud.com/blog/${post.slug}`} title={post.title} />
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogDetails;
