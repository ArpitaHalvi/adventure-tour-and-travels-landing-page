import { useState } from "react";
import { BUSINESS, NAV } from "../data/content";
import { GENERAL_MESSAGE, telHref, whatsappHref } from "../utils/contact";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="header" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
        <div className="wrap header__row">
          <a className="logo" href="#home">{BUSINESS.name}</a>
          <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
          <nav id="main-nav" className={open ? "nav is-open" : "nav"} aria-label="Main">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
            ))}
          </nav>
          <a className="btn btn--secondary header__call" href={telHref}>
            <PhoneIcon />
            <span>Call Now: {BUSINESS.phoneNumber}</span>
          </a>
        </div>
      </header>

      <div className="mobile-bar">
        <a href={telHref}><PhoneIcon /> Call Now</a>
        <a href={whatsappHref(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> WhatsApp Us
        </a>
      </div>
    </>
  );
}
