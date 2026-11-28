import { ShieldCheck } from "lucide-react";
import { chemicalRates, regularRates, topUpRates } from "../data/site";
import { Reveal } from "./interaction";

export function ServicePricing() {
  return <section className="section color-band" id="pricing" aria-labelledby="pricing-heading">
    <div className="shell">
      <Reveal className="section-top" effect="drop">
        <h2 id="pricing-heading">Service pricing</h2>
      </Reveal>

      <section className="rate-panel" id="regular-pricing" aria-labelledby="regular-heading">
        <Reveal effect="rise">
          <h3 id="regular-heading">Regular &amp; quarterly contract service</h3>
          <p>Regular service prices apply to all aircon sizes.</p>
          <table className="rate-table" aria-labelledby="regular-heading">
            <thead><tr><th scope="col">Units</th><th scope="col">One-time</th><th scope="col">Quarterly contract</th></tr></thead>
            <tbody>{regularRates.map(rate => (
              <tr key={rate.units}><th scope="row">{rate.units}</th><td>{rate.oneTime}</td><td>{rate.quarterly}</td></tr>
            ))}</tbody>
          </table>
        </Reveal>
      </section>

      <div className="rate-grid">
        <section className="rate-panel" id="chemical-pricing" aria-labelledby="chemical-heading">
          <Reveal effect="left">
            <h3 id="chemical-heading">Chemical wash services</h3>
            <p>An additional $20 applies to large units.</p>
            <table className="rate-table" aria-labelledby="chemical-heading">
              <thead><tr><th scope="col">Service</th><th scope="col">Price per unit</th></tr></thead>
              <tbody>{Object.values(chemicalRates).map(rate => (
                <tr key={rate.name}><th scope="row">{rate.name}</th><td>{rate.price}</td></tr>
              ))}</tbody>
            </table>
          </Reveal>
        </section>
        <section className="rate-panel" aria-labelledby="checking-heading">
          <Reveal effect="right">
            <h3 id="checking-heading">Gas top-up &amp; checking fee</h3>
            <table className="rate-table" aria-labelledby="checking-heading">
              <thead><tr><th scope="col">Service</th><th scope="col">Price</th></tr></thead>
              <tbody>{topUpRates.map(rate => (
                <tr key={rate.name}><th scope="row">{rate.name}</th><td>{rate.price}</td></tr>
              ))}</tbody>
            </table>
            <p>The checking fee is waived or deducted if the repair includes parts replacement.</p>
          </Reveal>
        </section>
      </div>

      <Reveal className="warranty-panel" effect="diagonal">
        <ShieldCheck size={26} aria-hidden="true" />
        <div>
          <h3>Warranty &amp; service guarantee</h3>
          <ul>
            <li>All standard cleaning services come with a 90-day warranty.</li>
            <li>Quarterly contract customers get a free return inspection with no transport or checking fee.</li>
          </ul>
        </div>
      </Reveal>
    </div>
  </section>;
}
