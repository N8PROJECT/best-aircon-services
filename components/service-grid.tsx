import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "../data/site";
import { Reveal } from "./interaction";

const cardEffects = ["left", "zoom", "right"] as const;

export function ServiceGrid() {
  return <div className="services-grid">
    {services.map((service, index) => (
      <Reveal key={service.slug} effect={cardEffects[index]} delay={index * 0.07}>
        <Link className="service-card" href={`/services/${service.slug}`}>
          <span className="round service-arrow"><ArrowUpRight size={22} aria-hidden="true" /></span>
          <div className="service-copy">
            <h3>{service.title}</h3>
            <p className="service-price">{service.price}</p>
            <p>{service.summary}</p>
          </div>
        </Link>
      </Reveal>
    ))}
  </div>;
}
