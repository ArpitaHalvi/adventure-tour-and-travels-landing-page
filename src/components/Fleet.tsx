import { FLEET } from "../data/content";
import { buildMessage, whatsappHref } from "../utils/contact";
import Photo from "./Photo";

const TRAVELLER_PHOTOS = [
  { image: "tempo-traveller-exterior", alt: "Our white Force Traveller, seen from the back and side", position: "50% 62%" },
  { image: "tempo-traveller-interior-lights", alt: "Tempo Traveller cabin with rows of seats and ceiling lights" },
  { image: "tempo-traveller-interior-seats", alt: "Tempo Traveller push-back seats and aisle" },
];

export default function Fleet() {
  return (
    <section className="section section--dark" id="fleet">
      <div className="wrap">
        <div className="heading" data-reveal>
          <h2>Choose the Right Car for Your Trip</h2>
          <p>Every car is AC, cleaned before each ride and driven by a verified local driver.</p>
        </div>
        <ul className="fleet">
          {FLEET.map((v) => (
            <li key={v.type} className="car" data-reveal>
              <figure className="car__photo">
                <Photo name={v.image} alt={v.alt} position={v.position} sizes="(min-width: 60rem) 40vw, 100vw" />
              </figure>
              <div className="car__body">
                <div className="car__head">
                  <h3>{v.type}</h3>
                  <p className="plate">{v.perKm === null ? "Ask fare" : `₹${v.perKm}/km`}</p>
                </div>
                <p className="car__meta">{v.models}. {v.seats} seats, {v.bags} {v.bags === "1" ? "bag" : "bags"}.</p>
                <p>{v.line}</p>
                <a className="btn btn--secondary" href={whatsappHref(buildMessage("I want to book this car.", [["Car", `${v.type} (${v.models})`]]))} target="_blank" rel="noopener noreferrer" aria-label={`Book This Car: ${v.type}`}>
                  Book This Car
                </a>
              </div>
            </li>
          ))}
        </ul>
        <div className="traveller">
          <h3 data-reveal>Travelling as a group? Step inside our Tempo Travellers</h3>
          <ul>
            {TRAVELLER_PHOTOS.map((p) => (
              <li key={p.image} data-reveal>
                <Photo name={p.image} alt={p.alt} position={p.position} sizes="(min-width: 48rem) 33vw, 100vw" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
