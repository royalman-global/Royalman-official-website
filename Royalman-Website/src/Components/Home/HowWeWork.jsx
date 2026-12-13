import React from "react";
import { CONSULTATION_LINK } from "../../Data/contact";

const steps = [
  ["Free consultation", "A short call about your business and what you need."],
  ["70% deposit", "Once we agree on the plan, a deposit starts the work."],
  ["Send your content", "Your logo, pictures and text. We can help with the rest."],
  ["Review the draft", "You see the first version and tell us what to change."],
  ["Pay and launch", "You approve, pay the remaining 30%, and we put it online."],
];

const HowWeWork = () => (
  <section className="section">
    <div className="wrap">
      <h2 className="h-section">How a custom project works</h2>
      <p className="lead">For online stores, web apps and anything made to order.</p>
      <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map(([title, text], i) => (
          <li key={title} className="border-t-4 border-brandTwo pt-4">
            <span className="font-display text-3xl font-extrabold text-brandOne">{i + 1}</span>
            <h3 className="mt-2 text-lg font-bold">{title}</h3>
            <p className="mt-1 text-slate">{text}</p>
          </li>
        ))}
      </ol>
      <a href={CONSULTATION_LINK} target="_blank" rel="noreferrer" className="btn-blue mt-10">Book a free consultation</a>
    </div>
  </section>
);

export default HowWeWork;
