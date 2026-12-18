import { FLEET } from "../data/content";
import { buildMessage, whatsappHref } from "../utils/contact";
import Photo from "./Photo";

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
                  <p className="plate">₹{v.perKm}/km</p>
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
      </div>
    </section>
  );
}
