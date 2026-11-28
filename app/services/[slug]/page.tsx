import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, Receipt } from "lucide-react";
import { Reveal } from "../../../components/interaction";
import { company, services } from "../../../data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  return service ? { title: `${service.title} | ${company.name}`, description: service.summary } : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  return <main id="main-content" className="shell service-page">
    <Reveal effect="fade">
      <Link className="back-link" href="/services"><ArrowLeft size={16} aria-hidden="true" /> All aircon services</Link>
    </Reveal>
    <article className="service-detail" aria-labelledby="service-heading">
      <div className="service-detail-copy">
        <Reveal effect="rise">
          <h1 id="service-heading">{service.title}</h1>
          <p className="detail-summary">{service.summary}</p>
        </Reveal>
      </div>
      <Reveal className="booking-panel" effect="diagonal">
        <p className="service-price">{service.price}</p>
        <p className="service-inclusions"><Receipt size={18} aria-hidden="true" /> GST and transport included</p>
        <Link className="pricing-link" href={`/services#${service.pricingId}`}>See full pricing and conditions</Link>
        <a className="pill primary booking-button" href={company.whatsappUrl}>
          <MessageCircle size={18} aria-hidden="true" /> WhatsApp Us for Instant Slot
        </a>
      </Reveal>
    </article>
  </main>;
}
