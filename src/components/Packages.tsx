import { CITY, PACKAGES, inr, type TourPackage } from "../data/content";
import { buildMessage, whatsappHref } from "../utils/contact";
import Photo from "./Photo";

const price = (p: TourPackage) =>
  p.sedan === null && p.suv === null ? "Fare on request" : `Sedan from ${inr(p.sedan)} · SUV from ${inr(p.suv)}`;

export default function Packages() {
  return (
    <section className="section" id="packages">
      <div className="wrap">
        <div className="heading" data-reveal>
          <h2>Explore More, Worry Less</h2>
          <p>Visit the best temples and sightseeing spots around {CITY} without worrying about routes, parking or timings. Our drivers have done these trips hundreds of times.</p>
        </div>
        <ul className="packages">
          {PACKAGES.map((p) => (
            <li key={p.name} data-reveal>
              <figure className="packages__photo">
                <Photo name={p.image} alt={p.alt} sizes="(min-width: 48rem) 50vw, 100vw" />
              </figure>
              <p className="packages__days">{p.days}</p>
              <h3>{p.name}</h3>
              <p>{p.plan}</p>
              <p className="packages__price">{price(p)}</p>
              <a className="btn btn--secondary" href={whatsappHref(buildMessage("I want to plan this trip.", [["Package", `${p.name} (${p.days})`]]))} target="_blank" rel="noopener noreferrer" aria-label={`Plan My Darshan Trip: ${p.name}`}>
                Plan My Darshan Trip
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
