import { CORPORATE_CLIENTS, GOOGLE_REVIEWS_URL, RATING, REVIEWS } from "../data/content";
import { buildMessage, whatsappHref } from "../utils/contact";
import Photo from "./Photo";

export default function Reviews() {
  return (
    <section className="section" id="reviews">
      <div className="wrap reviews">
        <figure className="reviews__photo" data-reveal>
          <Photo name="hatchback-baleno-forest-stop" alt="Our Baleno stopped by a forest road" sizes="(min-width: 60rem) 36vw, 100vw" position="50% 66%" />
        </figure>
        <div>
          <div className="heading" data-reveal>
            <h2>What Our Riders Say</h2>
            {RATING && <p>★ {RATING.stars} on Google from {RATING.count} reviews</p>}
            {REVIEWS.length === 0 && <p>Travelled with us? Tell us how the ride went. Your feedback helps the next family choose with confidence.</p>}
          </div>
          {REVIEWS.map((r) => (
            <blockquote key={r.name + r.quote} data-reveal>
              <p>“{r.quote}”</p>
              <footer>{r.name}, {r.city}</footer>
            </blockquote>
          ))}
          <a className="btn btn--secondary" href={GOOGLE_REVIEWS_URL || whatsappHref(buildMessage("here is my feedback about my ride.", []))} target="_blank" rel="noopener noreferrer">
            {GOOGLE_REVIEWS_URL ? "Read all reviews on Google" : "Share your feedback"}
          </a>
          {CORPORATE_CLIENTS.length > 0 && <p>Trusted by teams at {CORPORATE_CLIENTS.join(" · ")}</p>}
        </div>
      </div>
    </section>
  );
}
