import { useEffect, useState } from "react";
import { BUSINESS, NAV } from "../data/content";
import { GENERAL_MESSAGE, telHref, whatsappHref } from "../utils/contact";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll(); // the page may load already scrolled (reload, #anchor link)
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <>
      <header className={solid ? "header is-solid" : "header"} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
        <div className="wrap header__row">
          <a className="logo" href="#home">
            <img src={solid ? "/logos/logo-horizontal.svg" : "/logos/logo-horizontal-light.svg"} alt={BUSINESS.name} width={277} height={64} />
          </a>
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
