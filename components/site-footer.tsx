import Link from "next/link";
import { Logo, NavLinks, Reveal } from "./interaction";
import { company, services } from "../data/site";

export function SiteFooter() {
  return <footer className="section" id="location">
    <div className="shell">
      <Reveal className="footer-grid" effect="rise">
        <div className="footer-brand">
          <Logo />
          <p>UEN: {company.uen}<br />{company.location}<br />{company.hours}</p>
          <ul className="footer-phones">
            {company.contacts.map(contact => (
              <li key={contact.number}><a href={`tel:+${contact.number}`}>{contact.label}</a></li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer navigation"><NavLinks /></nav>
        <nav aria-label="Footer services">
          {services.map(service => <Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>)}
        </nav>
      </Reveal>
      <div className="footer-bottom">&copy; {new Date().getFullYear()} {company.name}</div>
    </div>
  </footer>;
}
