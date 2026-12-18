import { POLICY } from "../data/content";

export default function Pricing() {
  return (
    <section className="section section--alt" id="pricing">
      <div className="wrap split">
        <div className="heading" data-reveal>
          <h2>Clear Pricing, No Surprises</h2>
          <p>We tell you everything before you book, so the final bill matches the quote.</p>
        </div>
        <table className="policy" data-reveal>
          <thead>
            <tr><th scope="col">Item</th><th scope="col">Policy</th></tr>
          </thead>
          <tbody>
            {POLICY.map(([item, policy]) => (
              <tr key={item}><th scope="row">{item}</th><td>{policy}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
