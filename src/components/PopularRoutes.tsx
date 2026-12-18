import { CITY, FLEET, ROUTES } from "../data/content";
import { buildMessage, whatsappHref } from "../utils/contact";
import { WhatsAppIcon } from "./Icons";

const askRoute = (to: string) =>
  whatsappHref(buildMessage("I want to book this route.", [["From", CITY], ["To", to]]));

const rates = FLEET.filter((v) => v.perKm !== null);

export default function PopularRoutes() {
  return (
    <section className="section section--alt" id="routes">
      <div className="wrap">
        <div className="heading" data-reveal>
          <h2>Popular Routes from {CITY}</h2>
          <p>One-way and round trips by car. Tap Book to get your fare on WhatsApp.</p>
        </div>

        <ul className="rates" data-reveal>
          {rates.map((v) => (
            <li key={v.type}>
              <strong>₹{v.perKm}/km</strong> {v.type} ({v.models})
            </li>
          ))}
        </ul>

        <ul className="routes">
          {ROUTES.map((r) => (
            <li key={r.to} data-reveal>
              <h3>{CITY} to {r.to}</h3>
              {r.km !== null && <span className="milestone">{r.km} km</span>}
              <a className="btn btn--secondary btn--small" href={askRoute(r.to)} target="_blank" rel="noopener noreferrer" aria-label={`Book ${CITY} to ${r.to}`}>Book</a>
            </li>
          ))}
          <li className="routes__other" data-reveal>
            <h3>Going somewhere else?</h3>
            <a className="btn btn--whatsapp btn--small" href={whatsappHref(buildMessage("please share the fare for my route.", [["From", CITY]]))} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> Ask for a fare
            </a>
          </li>
        </ul>

        <p className="routes__note" data-reveal>Distances are approximate. Prices include driver charges and fuel. Toll, parking and state tax are extra where applicable.</p>
      </div>
    </section>
  );
}
