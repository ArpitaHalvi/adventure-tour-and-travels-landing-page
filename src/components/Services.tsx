import { BriefcaseBusiness, Clock4, Landmark, PartyPopper, Plane, Repeat, Route, TrainFront } from "lucide-react";
import { SERVICES } from "../data/content";
import Photo from "./Photo";

/* Icon (and, for the wide cards, a photo) for each service, keyed by title. */
const LOOK = {
  "Airport Transfers": { icon: Plane, photo: "sedan-dzire-temple-night", position: "50% 62%" },
  "Railway Station Pickup": { icon: TrainFront },
  "Jabalpur City Cab": { icon: Clock4 },
  "One Way Outstation": { icon: Route },
  "Round Trip Outstation": { icon: Repeat },
  "Temple & Sightseeing Tours": { icon: Landmark, photo: "place-maihar-temple", position: "50% 30%" },
  "Wedding & Events": { icon: PartyPopper, photo: "hatchback-baleno-wedding-garland", position: "50% 72%" },
  "Corporate Travel": { icon: BriefcaseBusiness },
} as Record<string, { icon: typeof Plane; photo?: string; position?: string }>;

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="heading heading--center" data-reveal>
          <h2>One Call for Every Journey</h2>
          <p>Taxi service in Jabalpur and car rental for every trip, from a quick airport drop to a week-long road trip.</p>
        </div>
        <ul className="services">
          {SERVICES.map((s) => {
            const { icon: Icon, photo, position } = LOOK[s.title] ?? { icon: Route };
            return (
              <li key={s.title} className={photo ? "service service--photo" : "service"} data-reveal>
                {photo && <Photo name={photo} alt="" position={position} sizes="(min-width: 64rem) 40rem, 100vw" />}
                <div className="service__body">
                  <span className="icon-chip"><Icon aria-hidden="true" /></span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
