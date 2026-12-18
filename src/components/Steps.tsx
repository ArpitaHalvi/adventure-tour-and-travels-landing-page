import { CarTaxiFront, IndianRupee, MessageCircle } from "lucide-react";
import { STEPS } from "../data/content";

const ICONS = [MessageCircle, IndianRupee, CarTaxiFront]; // same order as STEPS

export default function Steps() {
  return (
    <section className="section section--primary" id="how">
      <div className="wrap">
        <div className="heading" data-reveal>
          <h2>Book Your Ride in 3 Easy Steps</h2>
        </div>
        <ol className="steps">
          {STEPS.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <li key={s.title} data-reveal>
                <span className="steps__icon"><Icon aria-hidden="true" /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
