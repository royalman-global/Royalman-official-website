import React from "react";

const checks = ["Site goes down", "SSL about to expire", "Broken links and missing images", "Private files left open", "Slow pages", "Missing Google settings", "Server errors"];

const Doctor = () => (
  <section className="section" id="website-doctor">
    <div className="wrap grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
      <div>
        <h2 className="h-section">Website Doctor watches your site day and night</h2>
        <p className="lead">
          It finds problems, explains them in plain English and tells you what to do. On websites hosted with us it can repair many in one click.
          It is free with our hosting.
        </p>
        <a href="https://royalmancloud.com/website-doctor" target="_blank" rel="noreferrer" className="btn-blue mt-8">Open Website Doctor</a>
      </div>
      <div className="rounded-3xl bg-ink p-8 text-white">
        <h3 className="text-xl font-bold">What it catches</h3>
        <ul className="mt-4">
          {checks.map((c) => <li key={c} className="border-t border-white/15 py-2.5">{c}</li>)}
        </ul>
      </div>
    </div>
  </section>
);

export default Doctor;
