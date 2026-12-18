import { Star } from "lucide-react";
import { CORPORATE_CLIENTS, GOOGLE_REVIEWS_URL, RATING, REVIEWS } from "../data/content";
import { buildMessage, whatsappHref } from "../utils/contact";

export default function Reviews() {
  return (
    <section className="section" id="reviews">
      <div className="wrap">
        <div className="heading heading--center" data-reveal>
          <h2>What Our Riders Say</h2>
          {RATING && (
            <p className="rating">
              <Star className="rating__star" aria-hidden="true" />
              <strong>{RATING.stars}</strong> on Google from {RATING.count} reviews
            </p>
          )}
        </div>

        <ul className="reviews">
          {REVIEWS.map((r) => (
            <li key={r.name} data-reveal>
              <div className="reviews__stars" role="img" aria-label={`${r.stars} out of 5 stars`}>
                {Array.from({ length: r.stars }, (_, i) => <Star key={i} aria-hidden="true" />)}
              </div>
              <figure>
                <blockquote>“{r.quote}”</blockquote>
                <figcaption>
                  {r.name}
                  {r.city && `, ${r.city}`}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="reviews__foot" data-reveal>
                    <a className="btn btn--secondary" href={GOOGLE_REVIEWS_URL || whatsappHref(buildMessage("here is my feedback about my ride.", []))} target="_blank" rel="noopener noreferrer">
            {GOOGLE_REVIEWS_URL ? "Read all reviews on Google" : "Share your feedback"}
          </a>
          {CORPORATE_CLIENTS.length > 0 && <p>Trusted by teams at {CORPORATE_CLIENTS.join(" · ")}</p>}
        </div>
      </div>
    </section>
  );
}
