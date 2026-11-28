import Image from "next/image";
import { BadgeCheck, Languages, Receipt } from "lucide-react";
import { Reveal } from "../components/interaction";
import { ServiceGrid } from "../components/service-grid";
import { company, reviews } from "../data/site";

const trustIcons = [BadgeCheck, Languages, Receipt];

function ServicePill({ href, children }: { href: string; children: string }) {
  return <a className="pill primary" href={href}>{children}</a>;
}

export default function HomePage() {
  return <main id="main-content" className="home-content">
    <section className="shell hero" aria-labelledby="hero-heading">
      <Reveal className="intro-grid" effect="rise">
        <div>
          <span className="eyebrow">{company.eyebrow}</span>
          <h1 id="hero-heading">{company.headline}</h1>
        </div>
        <div>
          <p>{company.description}</p>
          <ServicePill href={company.whatsappUrl}>WhatsApp Us for Instant Slot</ServicePill>
        </div>
      </Reveal>
      <Reveal className="hero-frame" effect="settle">
        <div className="hero-photo">
          <Image src="/images/singapore-hero.webp" alt="Marina Bay skyline in Singapore at dusk" fill sizes="92vw" preload />
        </div>
        <ul className="trust-badges" aria-label="Company credentials and commitments">
          {company.trustBadges.map((badge, index) => {
            const Icon = trustIcons[index];
            return <li key={badge}><Icon size={19} aria-hidden="true" />{badge}</li>;
          })}
        </ul>
      </Reveal>
    </section>

    <section className="shell section" id="services" aria-labelledby="services-heading">
      <Reveal className="section-top" effect="drop">
        <h2 id="services-heading">Aircon services for homes and offices</h2>
        <ServicePill href="/services#pricing">View full pricing</ServicePill>
      </Reveal>
      <ServiceGrid />
    </section>

    <section className="section color-band" id="reviews" aria-labelledby="reviews-heading">
      <div className="shell">
        <Reveal className="section-top" effect="fade">
          <h2 id="reviews-heading">Google reviews</h2>
        </Reveal>
        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <Reveal effect={index === 0 ? "tilt" : "diagonal"} key={review}>
              <figure className="review-card">
                <blockquote><p>“{review}”</p></blockquote>
                <figcaption>Verified Google Review</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  </main>;
}
