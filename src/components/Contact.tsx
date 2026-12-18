import { useState, type SubmitEvent } from "react";
import { BUSINESS } from "../data/content";
import { GENERAL_MESSAGE, buildMessage, isValidMobile, mailHref, openWhatsApp, telHref, today, whatsappHref } from "../utils/contact";
import { WhatsAppIcon } from "./Icons";

export default function Contact() {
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
      buildMessage("I have an enquiry.", [
        ["Name", get("name")],
        ["Mobile", get("mobile")],
        ["Pickup", get("pickup")],
        ["Drop", get("drop")],
        ["Date", get("date")],
        ["Message", get("message")],
      ]),
    );
  }

  return (
    <section className="section section--dark" id="contact">
      <div className="wrap contact">
        <div>
          <div className="heading" data-reveal>
            <h2>Book Your Ride Now</h2>
            <p>Call, WhatsApp or fill the form. We reply within minutes, day or night.</p>
          </div>
          <dl className="contact__list" data-reveal>
            <div><dt>Phone</dt><dd><a href={telHref}>{BUSINESS.phoneNumber}</a></dd></div>
            <div><dt>WhatsApp</dt><dd><a href={whatsappHref(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer">{BUSINESS.phoneNumber}</a></dd></div>
            <div><dt>Email</dt><dd><a href={mailHref}>{BUSINESS.email}</a></dd></div>
            <div><dt>Office</dt><dd>{BUSINESS.address}<br /><a href={BUSINESS.mapLink} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></dd></div>
            <div><dt>Open</dt><dd>24 hours, 7 days</dd></div>
          </dl>
        </div>

        <form className="enquiry" onSubmit={submit} aria-label="Send an enquiry" data-reveal>
          <div className="fields">
            <label className="field">Name<input name="name" required autoComplete="name" /></label>
            <label className="field">
              Mobile number
              <input type="tel" name="mobile" inputMode="tel" required autoComplete="tel" aria-invalid={mobileError ? true : undefined} aria-describedby={mobileError ? "enquiry-mobile-error" : undefined} onChange={() => setMobileError("")} />
            </label>
            <label className="field">Pickup<input name="pickup" /></label>
            <label className="field">Drop<input name="drop" /></label>
            <label className="field field--wide">Date<input type="date" name="date" min={today()} /></label>
            <label className="field field--wide">Message<textarea name="message" rows={3} /></label>
          </div>
          {mobileError && <p className="error" id="enquiry-mobile-error" role="alert">{mobileError}</p>}
          <button className="btn btn--whatsapp btn--block" type="submit"><WhatsAppIcon /> Send Enquiry</button>
        </form>

        <iframe
          className="contact__map"
          title={`Map to the ${BUSINESS.name} office`}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(BUSINESS.mapQuery)}&z=15&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
