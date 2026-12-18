import { CITY, ROUTES, inr } from "../data/content";
import { buildMessage, whatsappHref } from "../utils/contact";
import { WhatsAppIcon } from "./Icons";

const askRoute = (to: string) =>
  whatsappHref(buildMessage("I want to book this route.", [["From", CITY], ["To", to]]));

export default function PopularRoutes() {
  return (
    <section className="section section--alt" id="routes">
      <div className="wrap">
        <div className="heading" data-reveal>
          <h2>Popular Routes from {CITY}</h2>
          <p>Clear, fixed prices with no surprises. Tap Book to confirm your ride on WhatsApp.</p>
        </div>
        <table className="routes" data-reveal>
          <caption className="sr-only">Distances and taxi fares from {CITY}</caption>
          <thead>
            <tr>
              <th scope="col">Route</th>
              <th scope="col">Distance</th>
              <th scope="col">Sedan one way</th>
              <th scope="col">SUV one way</th>
              <th scope="col">Sedan round trip (same day)</th>
              <th scope="col"><span className="sr-only">Book</span></th>
            </tr>
          </thead>
          <tbody>
            {ROUTES.map((r) => (
              <tr key={r.to}>
                <th scope="row">{CITY} to {r.to}</th>
                <td data-label="Distance"><span className="milestone">{r.km} km</span></td>
                <td data-label="Sedan one way">{inr(r.sedanOneWay)}</td>
                <td data-label="SUV one way">{inr(r.suvOneWay)}</td>
                <td data-label="Sedan round trip">{inr(r.sedanRoundTrip)}</td>
                <td>
                  <a className="btn btn--secondary btn--small" href={askRoute(r.to)} target="_blank" rel="noopener noreferrer" aria-label={`Book ${CITY} to ${r.to}`}>Book</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="routes__foot" data-reveal>
          <p>Distances are approximate. Prices include driver charges and fuel. Toll, parking and state tax are extra where applicable.</p>
          <a className="btn btn--secondary" href={whatsappHref(buildMessage("please share the fare for my route.", [["From", CITY]]))} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Don’t see your route? Ask for a fare
          </a>
        </div>
      </div>
    </section>
  );
}
