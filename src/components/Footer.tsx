import { useRef, useState } from "react";
import {
  BUSINESS,
  CITY,
  FOOTER_LINKS,
  GSTIN,
  LEGAL,
  // PHOTO_CREDITS,
  SOCIAL,
  STATE,
} from "../data/content";

export default function Footer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [doc, setDoc] = useState(LEGAL[0]);

  function show(entry: (typeof LEGAL)[number]) {
    setDoc(entry);
    dialog.current?.showModal();
  }

  return (
    <footer className="footer">
      <div className="wrap">
        <img className="footer__logo" src="/logos/logo-horizontal.svg" alt={BUSINESS.name} width={277} height={64} loading="lazy" />
        <div className="footer__grid">
          <p>
            {BUSINESS.name} is a {CITY}-based taxi and tour service offering car
            rental, city cabs, airport transfers, outstation cabs and tour
            packages across {STATE} and beyond.
          </p>
          <ul>
            {FOOTER_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <ul>
            {LEGAL.map((l) => (
              <li key={l.title}>
                <button type="button" onClick={() => show(l)}>
                  {l.title}
                </button>
              </li>
            ))}
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {/* <details className="footer__credits">
          <summary>Photo credits</summary>
          <ul>
            {PHOTO_CREDITS.map((c) => (
              <li key={c.source}>
                <a href={c.source} target="_blank" rel="noopener noreferrer">{c.title}</a> by {c.author},{" "}
                <a href={c.licenceUrl} target="_blank" rel="noopener noreferrer">{c.licence}</a>, via Wikimedia Commons (resized and cropped)
              </li>
            ))}
          </ul>
        </details> */}
        <div className="footer__legal">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
            {GSTIN && <> GSTIN: {GSTIN}</>}
          </p>
          <p>
            Developed by{" "}
            <a href="https://vipprow.com" target="_blank" rel="noopener">
              Vipprow
            </a>
          </p>
        </div>
      </div>

      <dialog ref={dialog} className="dialog" aria-labelledby="legal-title">
        <h2 id="legal-title">{doc.title}</h2>
        {doc.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <form method="dialog">
          <button className="btn btn--secondary">Close</button>
        </form>
      </dialog>
    </footer>
  );
}
