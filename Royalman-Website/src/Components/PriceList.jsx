import React from "react";
import { ask } from "../Data/contact";

const PriceList = ({ items }) => (
  <ul className="border-t border-ink">
    {items.map((s) => (
      <li key={s.name} className="grid gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[1fr_11rem_4rem] sm:items-center">
        <div>
          <h3 className="text-lg font-bold">{s.name}</h3>
          <p className="text-slate">{s.about}</p>
        </div>
        <p className="font-bold tabular-nums text-brandTwo sm:text-right">{s.price}</p>
        <a href={s.url || ask(`Hello Royalman, I want: ${s.name}.`)} target="_blank" rel="noreferrer"
          aria-label={`${s.url ? "Open" : "Order"}: ${s.name}`} className="link justify-self-start sm:justify-self-end">
          {s.url ? "Open" : "Order"}
        </a>
      </li>
    ))}
  </ul>
);

export default PriceList;
