import { BadgeCheck, CarFront, Clock, ReceiptText, Snowflake } from "lucide-react";
import { useState } from "react";
import { CITY, DESTINATIONS, FLEET, TRUST } from "../data/content";
import BookingForm from "./BookingForm";
import Photo from "./Photo";

const TRUST_ICONS = [ReceiptText, BadgeCheck, Snowflake, Clock]; // same order as TRUST
const suv = FLEET.find((v) => v.type === "SUV")!;

export default function Hero() {
  const [selected, setSelected] = useState<(typeof DESTINATIONS)[number] | null>(null);
  const shown = selected ?? DESTINATIONS[0];

  return (
    <section className="hero" id="home">
      <div className="hero__backdrop" data-hero-photo>
        <Photo key={shown.image} name={shown.image} width={shown.width} position={shown.position} alt="" sizes="100vw" eager />
      </div>

      <div className="wrap hero__grid">
        <div className="hero__copy">
          <h1 className="hero__title" data-hero>
            {CITY}’s Trusted Taxi Service, <span>Available 24x7</span>
          </h1>
          <p className="hero__sub" data-hero>
            Airport transfers, local rides, outstation trips and tour packages in clean AC cars with experienced local drivers.
          </p>

          <div className="hero__places" role="group" aria-label="Pick a destination to fill in your drop location" data-hero>
            <p>Where to?</p>
            {DESTINATIONS.map((d) => (
              <button key={d.label} type="button" aria-pressed={selected === d} onClick={() => setSelected(d)}>
                {d.label}
              </button>
            ))}
          </div>

          <a className="ride-card" href="#fleet" data-hero>
            <Photo name="suv-maruti-ertiga-silver" alt="Our silver Maruti Ertiga taxi" sizes="10rem" eager position="55% 60%" />
            <span>
              <strong><CarFront aria-hidden="true" /> {suv.seats}-seater {suv.type}</strong>
              from ₹{suv.perKm}/km. See all our cars
            </span>
          </a>
        </div>

        <div className="hero__form" data-hero>
          <BookingForm destination={selected?.drop ?? ""} />
        </div>
      </div>

      <ul className="trust wrap" data-hero>
        {TRUST.map((item, i) => {
          const Icon = TRUST_ICONS[i];
          return (
            <li key={item}>
              <span className="icon-chip"><Icon aria-hidden="true" /></span>
              {item}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
