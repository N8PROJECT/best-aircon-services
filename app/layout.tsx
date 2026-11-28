import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { company } from "../data/site";
import { SiteHeader } from "../components/interaction";
import { SiteFooter } from "../components/site-footer";
import { MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: `${company.name} | Aircon Services in Singapore`,
  description: company.description,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <a className="skip" href="#main-content">Skip to content</a>
    <SiteHeader />
    {children}
    <SiteFooter />
    <button type="button" className="whatsapp-float" popoverTarget="whatsapp-contacts" aria-label="WhatsApp contact numbers">
      <MessageCircle size={24} aria-hidden="true" /><span>WhatsApp</span>
    </button>
    <div id="whatsapp-contacts" className="whatsapp-contacts" popover="auto">
      <p>Chat on WhatsApp</p>
      {company.contacts.map(contact => (
        <a key={contact.number} href={`https://wa.me/${contact.number}`}>{contact.label}</a>
      ))}
    </div>
  </body></html>;
}
