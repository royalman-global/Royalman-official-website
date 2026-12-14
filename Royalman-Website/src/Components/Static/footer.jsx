import React from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { products } from "../../Data/products";
import { EMAIL, WHATSAPP_DISPLAY, WHATSAPP_LINK } from "../../Data/contact";

const social = [
  ["Facebook", "https://www.facebook.com/profile.php?id=61563814688772", FaFacebookF],
  ["LinkedIn", "https://www.linkedin.com/in/royalman-digital-concept-885514322", FaLinkedin],
  ["Instagram", "https://www.instagram.com/royalmandigital/", FaInstagram],
  ["X", "https://twitter.com/royalmanglobal", FaXTwitter],
];
const company = [["/services", "Services and prices"], ["/about", "About us"], ["/blog", "Blog"], ["/termsofservice", "Terms of service"], ["/privacypolicy", "Privacy policy"]];
const a = "text-white/75 hover:text-brandOne";

const Footer = () => (
  <footer className="bg-ink text-white">
    <div className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
      <div>
        <p className="font-display text-2xl font-bold">Royalman Digital Concept</p>
        <p className="mt-3 text-white/75">Software and websites for Nigerian businesses. CAC BN 8040965.</p>
        <p className="mt-3 text-white/75">Office: Angwan Lamu Junction, vi und Ado, Karu, Nasarawa State, Nigeria.</p>
      </div>
      <div>
        <h2 className="mb-4 font-bold">Products</h2>
        <ul className="space-y-2">
          {products.map((p) => <li key={p.slug}><Link className={a} to={`/products/${p.slug}`}>{p.name}</Link></li>)}
        </ul>
      </div>
      <div>
        <h2 className="mb-4 font-bold">Company</h2>
        <ul className="space-y-2">
          {company.map(([to, label]) => <li key={to}><Link className={a} to={to}>{label}</Link></li>)}
        </ul>
      </div>
      <div>
        <h2 className="mb-4 font-bold">Get in touch</h2>
        <p><a className={`${a} inline-flex items-center gap-2`} href={WHATSAPP_LINK} target="_blank" rel="noreferrer"><FaWhatsapp />WhatsApp {WHATSAPP_DISPLAY}</a></p>
        <p className="mt-2 break-all"><a className={a} href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        <div className="mt-5 flex gap-4 text-xl">
          {social.map(([label, url, Icon]) => <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label} className={a}><Icon /></a>)}
        </div>
      </div>
    </div>
    <p className="border-t border-white/15 py-5 text-center text-sm text-white/60">© {new Date().getFullYear()} Royalman Digital Concept. All rights reserved.</p>
  </footer>
);

export default Footer;
