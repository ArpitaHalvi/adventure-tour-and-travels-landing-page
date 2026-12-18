import { useState, type SubmitEvent } from "react";
import { CITY, FLEET } from "../data/content";
import {
  buildMessage,
  isValidMobile,
  openWhatsApp,
  today,
} from "../utils/contact";
import { WhatsAppIcon } from "./Icons";

const TRIPS = ["One Way", "Round Trip", "Local Rental", "Airport"] as const;
type Trip = (typeof TRIPS)[number];

export default function BookingForm({ destination }: { destination: string }) {
  const [trip, setTrip] = useState<Trip>("One Way");
  const [mobileError, setMobileError] = useState("");

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? "");

    if (!isValidMobile(get("mobile"))) {
      setMobileError("Enter a 10-digit mobile number.");
      (form.elements.namedItem("mobile") as HTMLInputElement).focus();
      return;
    }
    setMobileError("");

    openWhatsApp(
      buildMessage("please send me the fare for this trip.", [
        ["Trip type", trip],
        ["Pickup", get("pickup")],
        ["Drop", get("drop")],
        ["Package", get("package")],
        ["Date", get("date")],
        ["Time", get("time")],
        ["Return date", get("returnDate")],
        ["Car", get("car")],
        ["My mobile", get("mobile")],
      ]),
    );
  }

  return (
    <form className="booking" onSubmit={submit} aria-label="Get a taxi fare">
      <fieldset className="tabs">
        <legend className="sr-only">Trip type</legend>
        {TRIPS.map((t) => (
          <label key={t}>
            <input
              type="radio"
              name="trip"
              value={t}
              checked={trip === t}
              onChange={() => setTrip(t)}
            />
            <span>{t}</span>
          </label>
        ))}
      </fieldset>

      <div className="fields">
        <label className="field field--wide">
          Pickup location
          <input
            name="pickup"
            required
            placeholder={
              trip === "Airport"
                ? `${CITY} Airport or your address`
                : "Area or landmark"
            }
          />
        </label>

        {trip === "Local Rental" ? (
          <label className="field field--wide">
            Rental package
            <select name="package">
              <option>4 hours / 40 km</option>
              <option>8 hours / 80 km</option>
            </select>
          </label>
        ) : (
          <label className="field field--wide">
            Drop location
            <input
              key={destination}
              name="drop"
              defaultValue={destination}
              required
              placeholder={
                trip === "Airport" ? "Airport or destination" : "City or place"
              }
            />
          </label>
        )}

        <label className="field">
          Date
          <input type="date" name="date" required min={today()} />
        </label>
        <label className="field">
          Time
          <input type="time" name="time" required />
        </label>
        {trip === "Round Trip" && (
          <label className="field field--wide">
            Return date
            <input type="date" name="returnDate" required min={today()} />
          </label>
        )}
        <label className="field">
          Car type
          <select name="car">
            {FLEET.map((v) => (
              <option key={v.type}>{v.type}</option>
            ))}
          </select>
        </label>
        <label className="field">
          Your mobile number
          <input
            type="tel"
            name="mobile"
            inputMode="tel"
            autoComplete="tel"
            required
            aria-invalid={mobileError ? true : undefined}
            aria-describedby={mobileError ? "booking-mobile-error" : undefined}
            onChange={() => setMobileError("")}
          />
        </label>
      </div>
      {mobileError && (
        <p className="error" id="booking-mobile-error" role="alert">
          {mobileError}
        </p>
      )}

      <button className="btn btn--whatsapp btn--block" type="submit">
        <WhatsAppIcon /> Get Fare on WhatsApp
      </button>
      <p className="booking__note">
        We reply within minutes. No advance needed to enquire.
      </p>
    </form>
  );
}
