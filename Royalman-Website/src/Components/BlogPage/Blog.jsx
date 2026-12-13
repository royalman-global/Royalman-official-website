import React from "react";
import { Link } from "react-router-dom";
import posts from "./Posts.json";

const plain = (html) => html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

const Blog = () => (
  <div className="wrap py-12 md:py-20">
    <ul className="border-t border-ink">
      {posts.map((post) => (
        <li key={post.id} className="border-b border-line">
          <Link to={`/blog/${post.slug}`} className="group grid gap-6 py-8 md:grid-cols-[18rem_1fr] md:items-center">
            <img src={post.image.replace("/upload/", "/upload/f_auto,q_auto,w_600/")} alt="" loading="lazy" className="h-48 w-full rounded-2xl object-cover" />
            <div>
              <h2 className="text-2xl font-bold tracking-tight group-hover:text-brandTwo md:text-3xl">{post.title}</h2>
              <p className="mt-3 line-clamp-2 leading-7 text-slate">{plain(post.content)}</p>
              <p className="mt-3 text-sm text-slate">{post.author}, {post.date}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export default Blog;
