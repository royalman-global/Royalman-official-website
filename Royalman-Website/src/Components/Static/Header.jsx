import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_DISPLAY, WHATSAPP_LINK, ask } from "../../Data/contact";

const links = [["/", "Home"], ["/products", "Products"], ["/services", "Services"], ["/about", "About"], ["/blog", "Blog"]];
const QUOTE = ask("Hello, I would like a quote.");

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  const item = ({ isActive }) => `relative py-2 text-[15px] font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full ${isActive ? "text-brandTwo after:bg-brandOne" : "text-slate hover:text-ink"}`;
  const nav = links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"} className={item}>{label}</NavLink>);
  const quote = <a href={QUOTE} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-lg bg-brandTwo px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-ink">Get a quote</a>;
  const phone = (
    <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="flex items-center gap-2 whitespace-nowrap text-[15px] font-semibold text-ink hover:text-brandTwo">
      <FaWhatsapp aria-hidden="true" className="text-xl text-[#1faf54]" /> {WHATSAPP_DISPLAY}
    </a>
  );

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      {/* the gold and blue of the logo */}
      <div aria-hidden="true" className="h-[3px] bg-gradient-to-r from-brandOne via-brandTwo to-ink" />
      <div className="wrap flex h-[76px] items-center justify-between gap-4">
        <Link to="/" aria-label="Royalman Digital Concept, home" className="flex shrink-0 items-center gap-3">
          <img src="/logo.png" alt="" width="52" height="52" className="h-[52px] w-auto" />
          <span className="border-l border-line pl-3 leading-none">
            <span className="block font-display text-[21px] font-extrabold tracking-tight text-brandTwo">Royalman</span>
            <span className="mt-1 block text-[12.5px] font-medium text-slate">Digital Concept</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">{nav}</nav>
        <div className="hidden items-center gap-6 lg:flex">
          <span className="hidden xl:flex">{phone}</span>
          {quote}
        </div>
        <button type="button" className="rounded-lg border border-line p-2 text-2xl text-ink lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>
      {open && (
        <div className="wrap flex flex-col items-start gap-3 border-t border-line py-4 lg:hidden">
          <nav className="flex flex-col items-start gap-1" aria-label="Main">{nav}</nav>
          <span className="flex">{phone}</span>
          {quote}
        </div>
      )}
    </header>
  );
};

export default Header;
