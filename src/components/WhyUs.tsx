import { BadgeIndianRupee, CalendarX2, Clock, MapPinned, MoonStar, Sparkles } from "lucide-react";
import { BUSINESS, WHY } from "../data/content";
import Photo from "./Photo";

const ICONS = [BadgeIndianRupee, MapPinned, Clock, MoonStar, Sparkles, CalendarX2]; // same order as WHY

export default function WhyUs() {
  return (
    <section className="section section--alt" id="why">
      <div className="wrap why">
        <div>
          <div className="heading" data-reveal>
            <h2>Why Travellers Choose {BUSINESS.name}</h2>
          </div>
          <ul className="why__list">
            {WHY.map((w, i) => {
              const Icon = ICONS[i];
              return (
                <li key={w.title} data-reveal>
                  <span className="icon-chip"><Icon aria-hidden="true" /></span>
                  <div>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <figure className="why__photo" data-parallax>
          <Photo name="hatchback-baleno-countryside" alt="Our Baleno at an open countryside stop" sizes="(min-width: 60rem) 36vw, 100vw" position="50% 66%" />
        </figure>
      </div>
    </section>
  );
}
