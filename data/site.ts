export const company = {
  name: "Best Aircon Maintenances Pte Ltd",
  eyebrow: "ACRA-REGISTERED • 4.9★ GOOGLE RATING (373+ REVIEWS)",
  headline: "Affordable, All-Inclusive Aircon Cleaning & Repair in Singapore",
  description: "Transparent nett pricing with GST & transport included. Backed by a 90-day warranty, bilingual technicians, and zero hard-selling.",
  contacts: [
    { label: "+65 8345 2571", number: "6583452571" },
    { label: "+65 8161 1478", number: "6581611478" },
  ],
  whatsappUrl: "https://wa.me/6583452571",
  uen: "202512399N",
  location: "68 Circular Road, #02-01, Singapore 049422",
  hours: "Mon–Sat 8am–6pm, Sun 10am–5pm",
  trustBadges: [
    "90-Day Warranty",
    "Bilingual Technicians (English & Mandarin)",
    "GST & Transport Included",
  ],
};

export const regularRates = [
  { units: "1 unit", oneTime: "$30", quarterly: "$110" },
  { units: "2 units", oneTime: "$40", quarterly: "$140" },
  { units: "3 units", oneTime: "$50", quarterly: "$180" },
  { units: "4 units", oneTime: "$65", quarterly: "$240" },
  { units: "5 units", oneTime: "$80", quarterly: "$300" },
  { units: "Above 5 units", oneTime: "+$15 / unit", quarterly: "+$12 / unit" },
] as const;

export const chemicalRates = {
  jetwash: { name: "Chemical Jetwash", price: "$65" },
  overhaul: { name: "Chemical Overhaul", price: "$120" },
  outdoor: { name: "Chemical Outdoor", price: "$70" },
} as const;

export const topUpRates = [
  { name: "R22 gas top-up", price: "$10–$100" },
  { name: "R410 gas top-up", price: "$10–$150" },
  { name: "R32 gas top-up", price: "$10–$180" },
  { name: "Checking fee", price: "$30" },
] as const;

export const services = [
  {
    slug: "routine-aircon-maintenance",
    title: "General Aircon Wash",
    price: `${regularRates[2].oneTime} Nett for 3 Units`,
    pricingId: "regular-pricing",
    summary: "Complete cleaning of front covers, air filters, water trays, fan blowers, and drainage pipe vacuuming—plus a full system checkup.",
  },
  {
    slug: "chemical-cleaning-leak-repair",
    title: "Chemical Jetwash",
    price: `${chemicalRates.jetwash.price} Nett / Unit`,
    pricingId: "chemical-pricing",
    summary: "Deep chemical flush to remove stubborn dirt, mold, and musty odors, restoring crisp airflow and cooling efficiency.",
  },
  {
    slug: "full-chemical-overhaul",
    title: "Full Chemical Overhaul",
    price: `${chemicalRates.overhaul.price} Nett / Unit`,
    pricingId: "chemical-pricing",
    summary: "Full dismantling and deep chemical cleaning of internal coils and components to stop water leaks and bring back factory-level cooling.",
  },
] as const;

export const reviews = [
  "From my experience comparing a few companies before, Best Aircon offers one of the cheapest prices in Singapore, yet the service standard is honestly better than some of the more expensive ones I’ve tried.",
  "After the service, they cleaned up everything properly, leaving no mess behind. Really impressed with their aircon cleaning service—the technician arrived right on time.",
] as const;
