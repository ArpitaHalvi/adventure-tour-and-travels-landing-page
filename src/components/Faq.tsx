import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FAQS } from "../data/content";

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className="wrap split">
        <div className="heading" data-reveal>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div className="faq">
          {FAQS.map((f) => (
            // Opening an answer moves everything below, so scroll triggers must be re-measured.
            <details key={f.q} name="faq" data-reveal onToggle={() => ScrollTrigger.refresh()}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
