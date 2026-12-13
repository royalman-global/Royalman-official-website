import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { WHATSAPP_LINK } from "../../Data/contact";

const LOGO = "https://res.cloudinary.com/decwhxo32/image/upload/v1723390784/RoyalmanLogo_vvjuvk.png";
const links = [["/", "Home"], ["/products", "Products"], ["/services", "Services"], ["/about", "About"], ["/blog", "Blog"]];

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  const item = ({ isActive }) => `border-b-2 py-2 font-semibold ${isActive ? "border-brandOne" : "border-transparent hover:border-line"}`;
  const nav = links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"} className={item}>{label}</NavLink>);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="wrap flex h-16 items-center justify-between">
        <Link to="/" aria-label="Royalman Digital Concept, home">
          <img src={LOGO} alt="" className="h-10" />
        </Link>
        <nav className="hidden gap-8 md:flex" aria-label="Main">{nav}</nav>
        <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="btn-main !hidden !py-2 md:!inline-flex">WhatsApp us</a>
        <button type="button" className="p-2 text-2xl md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>
      {open && (
        <nav className="wrap flex flex-col items-start gap-1 border-t border-line py-4 md:hidden" aria-label="Main">
          {nav}
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="btn-main mt-3">WhatsApp us</a>
        </nav>
      )}
    </header>
  );
};

export default Header;
