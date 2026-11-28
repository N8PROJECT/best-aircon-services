import Link from "next/link";
import { ArrowLeft, Receipt } from "lucide-react";
import { Reveal } from "../../components/interaction";
import { ServiceGrid } from "../../components/service-grid";
import { ServicePricing } from "../../components/service-pricing";
import { company } from "../../data/site";

export const metadata = { title: `Aircon Services | ${company.name}` };

export default function ServicesPage() {
  return <main id="main-content" className="service-catalog">
    <div className="shell">
      <Reveal effect="fade">
        <Link className="back-link" href="/"><ArrowLeft size={16} aria-hidden="true" /> Home</Link>
      </Reveal>
      <section aria-labelledby="services-heading">
        <Reveal className="catalog-hero" effect="rise">
          <h1 id="services-heading">Aircon services</h1>
          <p className="service-inclusions"><Receipt size={18} aria-hidden="true" /> Nett prices include GST and transport.</p>
        </Reveal>
        <ServiceGrid />
      </section>
    </div>
    <ServicePricing />
  </main>;
}
