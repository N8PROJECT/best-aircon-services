# Voltix — UI Structure & Frontend Blueprint

> **Reference:** User-supplied Voltix landing-page screenshot, portrait image 636 × 2048 px.  
> **Version:** 1.0 · 27 November 2026  
> **Scope:** IA, page anatomy, semantic hierarchy, content modules, layout rules, suggested data contracts and implementation sequence.  
> **Important:** This is **a new Voltix page**, not an extension of the previously documented GO-Soft reference.

## 0. Evidence labels

- **[OBSERVED]**: visible in screenshot.
- **[ESTIMATED]**: apparent visual positioning/dimensions inferred from the scaled reference.
- **[PROPOSED]**: recommended behavior or page not visible in screenshot.
- No responsive/mobile variant, scroll behavior, opened nav, FAQs, quote form, or real routes were supplied. Those cannot be reverse-engineered as facts.
- The screenshot shows a wide **desktop design scaled down inside a gray presentation canvas**; gray exterior is not part of the webpage.

## 1. Information architecture

### 1.1 Primary page

```text
Voltix Site
└── Home / Landing Page [OBSERVED]
    ├── Global Header
    ├── Hero / Trust Proposition
    ├── About / Company Story + Proof
    ├── Services / Three Featured Services
    ├── Value Proposition / Four Promises
    ├── Testimonials / Customer Reviews
    ├── Final CTA / Phone Contact
    └── Global Footer
```

### 1.2 Destinations represented in navigation [OBSERVED LINKS; TARGETS UNKNOWN]

| Link label | Placement | Suggested route/anchor [PROPOSED] |
|---|---|---|
| `Voltix` logo | Header, Footer | `/` |
| `About` | Header, Footer | `/#about` or `/about` |
| `Services` | Header, Footer | `/#services` or `/services` |
| `Faq's` | Header, Footer | `/faq` |
| `Contact` | Header, Footer | `/contact` or `/#contact` |
| `Get a Quote` | Header CTA | `/quote` |
| `Explore our Service` | Hero | `/#services` |
| `View all Service` | Services header | `/services` |
| Service cards | Services section | `/services/{slug}` |
| Phone CTA | Final banner | `tel:{verified-number}` |
| Footer service links | Footer | Service detail pages |
| Social icons | Footer | Approved public profile URLs |

**Do not create nonexistent business pages silently.** For a single-page MVP, use valid in-page anchors for included sections and mark other routes as planned until implemented.

## 2. Visual page map — exact top-to-bottom order [OBSERVED]

```text
┌──────────────────────────────────────────────────────────────────┐
│ HEADER: Voltix logo              About Services Faq's Contact  ●│
├──────────────────────────────────────────────────────────────────┤
│ HERO INTRO                                                       │
│ Trusted Power.                     Short supporting copy          │
│ Certified People.                  [Explore our Service ↗]        │
│                                                                  │
│ ┌───────────────── HERO ELECTRICIAN PHOTO ─────────────────────┐ │
│ │                                                        chips│ │
│ │  [15+ Yrs / avatars / Professional Licensed]                 │ │
│ └──────────────────────────────────────────────────────────────┘ │
├──────────────────────────────────────────────────────────────────┤
│ ABOUT: Electricians first.          Origin story / 2009          │
│        Salespeople never.                                       │
│ ┌ team photo ┐      100%          4.9/5         ┌ tech photo ┐  │
│ └────────────┘   licensed      review rating    └────────────┘  │
├──────────────────────────────────────────────────────────────────┤
│ SERVICES: Complete electrical solutions    [View all Service ↗] │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐             │
│ │ Panel        │ │ Whole-home   │ │ Lighting     │             │
│ │ upgrades   ↗ │ │ rewiring   ↗ │ │ design     ↗ │             │
│ └──────────────┘ └──────────────┘ └──────────────┘             │
├──────────────────────────────────────────────────────────────────┤
│ VALUES / BENEFITS: asymmetric staircase composition             │
│ [Safety first]              Four things every client gets...    │
│            [Skilled Experts]        supporting text             │
│ [technician image]                  [24/7 Support]               │
│                   [Transparent Pricing]                         │
├──────────────────────────────────────────────────────────────────┤
│ TESTIMONIALS: Trusted by homeowners ...            (←) (→)       │
│ ┌ review 1 ┐ ┌ review 2 ┐ ┌ review 3 ┐                          │
│ └ author ──┘ └ author ──┘ └ author ──┘                          │
├──────────────────────────────────────────────────────────────────┤
│ FLOATING BLUE CTA BANNER (overlaps footer edge)                  │
│ electrician image | Have a job ...? [phone number ●]            │
├──────────────────────────────────────────────────────────────────┤
│ DARK FOOTER                                                      │
│ Voltix + description + socials  | primary links | service links │
│                                          copyright              │
└──────────────────────────────────────────────────────────────────┘
```

## 3. Section-by-section specification

### 3.1 `Header` — global navigation

**[OBSERVED]**

- Left: black Voltix wordmark, lightning mark embedded into the letterform.
- Right: `About`, `Services`, `Faq's`, `Contact`.
- Furthest right: near-black rounded button `Get a Quote`.
- Single-line alignment, no visible secondary nav or top announcement strip.

**Semantics [PROPOSED]:** `<header><div class="container"><a ...>Logo</a><nav>...</nav><a ...>Get a Quote</a></div></header>`.

**Responsive [PROPOSED]:** nav collapses into a labeled menu button; quote action either remains visible or appears as first prominent menu action. Do not assume sticky behavior.

### 3.2 `HeroSection` — trust-first positioning

**[OBSERVED]**

- Main heading: `Trusted Power. Certified People.` in two strong lines.
- Supporting description mentions residential and commercial electrical services, panel upgrades, rewiring and emergency repairs by licensed electricians.
- CTA label: `Explore our Service` (retain source spelling in fidelity builds).
- Wide photo of a male tradesperson in orange hard hat working in an electrical cabinet.
- Floating badge at lower-left: `15+ Yrs` plus overlapping portraits and licensing/professional caption.
- Tilted stacked chip labels at upper-right, colored blue/coral/lime. Tiny text cannot be transcribed with high confidence.

**Layout [ESTIMATED]:** top intro is approximately 65/35 left/right; image full available content width beneath, wide landscape crop.

**DOM model [PROPOSED]:** `section#home > .hero-copy-grid(h1, intro, cta) + .hero-media(image, experience-badge, benefit-chips)`.

**Mobile [PROPOSED]:** `h1 → copy → CTA → image`; place experience tile below image when overlay conflicts with subject. Shorten/relocate decorative benefit chips if necessary; do not conceal essential copy.

### 3.3 `AboutSection` — origin story + empirical proof

**[OBSERVED]**

- Section title: `Electricians first. Salespeople never.`
- Paragraph: company started in 2009 with one truck and a rule to explain work plainly, quote honestly and leave panels better than found.
- Lower asymmetrical media/metrics arrangement:
  - left image: team of electricians reviewing a tablet;
  - central metric `100%` with caption `Licensed electricians on every job`;
  - upper-right metric `4.9/5` with caption `Average review rating`;
  - right image: worker with white hard hat using electrical panel.
- A faint vertical divider separates some metric regions.

**Data concerns:** `100%`, `4.9/5`, and history are company claims; require approval before production.

**Recommended structure [PROPOSED]:**

```text
AboutSection
├── AboutIntroGrid
│   ├── SectionHeading
│   └── OriginStoryParagraph
└── ProofMosaic
    ├── TeamImage
    ├── LicensedMetric
    ├── ReviewRatingMetric
    └── TechnicianImage
```

### 3.4 `ServicesSection` — featured services

**[OBSERVED]** Heading `Complete electrical solutions`; right-side `View all Service` yellow pill. Three tall photographic cards, each with black bottom gradient and separate yellow arrow badge:

| Order | Service title visible | Image subject | Summary visible in screenshot |
|---|---|---|---|
| 1 | `Panel upgrades` | Worker adjacent to large panel array | Replace aging/undersized panel with modern capacity |
| 2 | `Whole-home rewiring` | Electrician working inside breaker cabinet | Update older wiring, incl. knob-and-tube/aluminum |
| 3 | `Lighting design & install` | Worker fitting hanging lights | Recessed, dimmer, outdoor lighting |

**Layout [ESTIMATED]:** 3 columns, equal widths with generous gaps, portrait cards. Chamfered upper-right corners.

**Interaction [PROPOSED]:** clickable cards and arrow affordance lead to a distinct service destination. Use one valid keyboard-focusable link per card (not nested anchors).

**Responsive [PROPOSED]:** 1 card/row on narrow mobile; 2-column tablet; 3-column desktop. `View all Service` wraps beneath the heading if needed.

### 3.5 `ValuesSection` — four promises

**[OBSERVED]** Asymmetric stepped composition with heading `Four things every client gets, no exceptions.` and supporting copy (mentions not being cheapest; doing the job right). A photo of a female electrician checking equipment sits lower-left. Four short feature cards:

| Feature title | Supporting idea |
|---|---|
| `Safety first` | Strict standards protect property and loved ones |
| `Skilled Experts` | Licensed electricians bring expertise and experience |
| `24/7 Support` | Help with electrical emergencies |
| `Transparent Pricing` | Honest estimates, no hidden fees |

All feature cards use warm off-white fills, yellow round icons, compact title and description. The cards form a loose diagonal staircase, **not a standard equal-height grid**.

**Hierarchy [PROPOSED]:** Heading and summary should appear before unordered feature list in DOM; decorative offsets applied only at desktop breakpoint. Supporting image may be adjacent without disrupting reading order.

### 3.6 `TestimonialsSection` — social proof

**[OBSERVED]** Heading `Trusted by homeowners in their toughest moments.` aligned left and two round carousel arrows aligned right. Three testimonials displayed in a horizontal row. Each card features five yellow stars, review body and overlapping customer badge below.

Visible author badges: `J. Okafor`, `Dana Marchetti`, `R. Huang`. Central badge is accented yellow. Supporting identifiers are small; verify transcription. Review text discusses emergency sparking panel, whole-floor rewiring and upfront quotes for a panel upgrade.

**Component structure [PROPOSED]:**

```text
TestimonialsSection
├── SectionHeading
├── CarouselControls
│   ├── PreviousButton
│   └── NextButton
└── TestimonialViewport
    └── TestimonialCard × N
        ├── StarRating
        ├── Quote
        └── ReviewerChip(avatar, name, descriptor)
```

**Interaction [PROPOSED]:** carousel moves by one review, supports touch swipe, keyboard navigation and reduced motion. No autoplay unless explicitly requested. Maintain accessible status, focus and hit targets. Exact carousel mechanics are **not observable** in screenshot.

### 3.7 `FinalCTASection` — high-intent telephone conversion

**[OBSERVED]** Wide blue/dark photo card: female electrician on left, white question `Have a job that needs a licensed electrician?` right. Phone number in dark pill; yellow round handset icon. Large translucent Voltix lettering on lower-right. CTA card extends into dark footer area.

**Conversion goal [PROPOSED]:** phone call or request a quote. Final banner favors calling rather than a visible form.

**Engineering [PROPOSED]:** `<a href="tel:+...">` for approved number. Distinct action text/accessible name. On narrow viewports, use a two-part photo/text arrangement or strong gradient; overlap can be reduced to prevent cramped layout.

### 3.8 `Footer` — site links and company footprint

**[OBSERVED]**

- Dark navy/near-black background.
- White Voltix logo, description about licensed residential/commercial electricians serving Portland metro since 2009 (business text requires verification).
- Three social icon controls resembling Facebook, X, Instagram.
- Main links: `About`, `Services`, `Faq's`, `Contact`.
- Service list: `Panel upgrades`, `Rewiring`, `EV chargers`, `Emergency repairs`.
- Fine separator and small copyright line at bottom.

**[PROPOSED]** Do not infer exact routes or social URLs. Use approved current year and legal copy; no placeholder links in shipping build.

## 4. Component tree — React/Next.js

```text
app/
├── layout.tsx
├── page.tsx
├── globals.css
├── services/                     # [PROPOSED; routes not pictured]
│   ├── page.tsx
│   └── [slug]/page.tsx
├── about/page.tsx                 # optional
├── faq/page.tsx                   # optional
├── contact/page.tsx               # optional
└── quote/page.tsx                 # optional

components/
├── layout/
│   ├── SiteHeader.tsx
│   ├── DesktopNav.tsx
│   ├── MobileNav.tsx
│   └── SiteFooter.tsx
├── sections/
│   ├── HeroSection.tsx
│   ├── AboutSection.tsx
│   ├── ServicesSection.tsx
│   ├── ValuesSection.tsx
│   ├── TestimonialsSection.tsx
│   └── FinalCTASection.tsx
├── ui/
│   ├── BrandLogo.tsx
│   ├── PillButton.tsx
│   ├── IconCircleButton.tsx
│   ├── TiltedTag.tsx
│   ├── ExperienceBadge.tsx
│   ├── Metric.tsx
│   ├── ServiceCard.tsx
│   ├── FeatureCard.tsx
│   ├── TestimonialCard.tsx
│   ├── StarRating.tsx
│   ├── ReviewerChip.tsx
│   └── ImageFrame.tsx
└── icons/
    └── ...

data/
├── site.ts
├── services.ts
├── values.ts
└── testimonials.ts

public/
├── images/                       # Original licensed assets required
└── brand/                        # Approved Voltix logo SVG
```

**Section composition:**

```tsx
export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ValuesSection />
        <TestimonialsSection />
        <FinalCTASection />
      </main>
      <SiteFooter />
    </>
  );
}
```

## 5. Suggested content/data contracts [PROPOSED]

```ts
type ImageAsset = {
  src: string;
  alt: string;
  focalPoint?: string; // e.g., "60% 50%"
};

type NavItem = {
  label: string;
  href: string;
};

type Service = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  image: ImageAsset;
  href: string;
};

type CompanyMetric = {
  label: string;
  value: string; // Keep symbols like "%", "/5"
  supportingText?: string;
  approved: boolean;
};

type ValueFeature = {
  id: 'safety' | 'expertise' | 'support' | 'pricing';
  title: string;
  description: string;
  icon: string;
};

type Testimonial = {
  id: string;
  quote: string;
  rating: number; // 0–5
  name: string;
  descriptor?: string;
  avatar?: ImageAsset;
  publicationApproved: boolean;
};

type SiteContact = {
  phoneDisplay: string;
  phoneE164: string;
  socials: NavItem[];
};
```

### Example service seed data [OBSERVED titles; proposed slugs]

```ts
export const services = [
  { id: 'panel', slug: 'panel-upgrades', title: 'Panel upgrades' },
  { id: 'rewiring', slug: 'whole-home-rewiring', title: 'Whole-home rewiring' },
  { id: 'lighting', slug: 'lighting-design-install', title: 'Lighting design & install' },
] as const;
```

These seed entries deliberately omit image paths and unverified destination URLs; populate from actual content/assets.

## 6. Layout and responsive wireframes [PROPOSED]

### Desktop `≥ 1024px`

```text
Header: [LOGO]                           [NAV NAV NAV NAV] [QUOTE]
Hero:   [H1 ~60%]                        [COPY+CTA ~40%]
        [FULL-WIDTH PHOTO + OVERLAYS]
About:  [HEADING]                        [BODY]
        [PHOTO]    [METRIC]              [METRIC]    [PHOTO]
Svc:    [HEADING]                                   [ALL SERVICES]
        [CARD 1]          [CARD 2]          [CARD 3]
Values: staggered cards + image + heading / supporting copy
Reviews:[HEADING]                                   [PREV][NEXT]
        [REVIEW 1]        [REVIEW 2]        [REVIEW 3]
CTA:    [PHOTO]                      [HEADLINE + PHONE CTA]
Footer: [LOGO/DESC/SOCIAL]            [NAV]          [SERVICES]
```

### Tablet `768–1023px`

```text
Hero: [H1] [COPY+CTA]
      [FULL PHOTO]
About: 2-col intro, 2-col visual/metrics mosaic
Services: [CARD 1] [CARD 2]
          [CARD 3 spans row / centered]
Values: heading/copy then 2-col features; optional image
Reviews: 2 cards visible; arrows
CTA: 2-col compact layout
Footer: brand row + two nav columns
```

### Mobile `< 768px`

```text
[LOGO]                                [MENU BUTTON]
[TRUSTED POWER. CERTIFIED PEOPLE.]
[DESCRIPTION]
[YELLOW SERVICE CTA]
[HERO PHOTO]
[15+ YEARS BADGE OR INLINE METRIC]

[ABOUT HEADLINE]
[ABOUT BODY]
[TEAM IMAGE]
[100%] [4.9/5]
[TECHNICIAN IMAGE]

[SERVICES HEADLINE]
[VIEW ALL SERVICE]
[SERVICE 1]
[SERVICE 2]
[SERVICE 3]

[VALUES HEADLINE]
[VALUES COPY]
[TECHNICIAN IMAGE]
[SAFETY]
[EXPERTS]
[SUPPORT]
[PRICING]

[TESTIMONIAL HEADING] [ARROWS]
[ONE REVIEW / SWIPE]

[CTA PHOTO OR RESPONSIVE BACKGROUND]
[CTA QUESTION]
[CALL BUTTON]

[FOOTER BRAND]
[FOOTER NAV LINKS]
[FOOTER SERVICE LINKS]
[SOCIAL + COPYRIGHT]
```

Note: **No mobile mockup was provided**, so mobile structures above are design recommendations, not source-matched measurements.

## 7. Functional behavior matrix

| Element | Expected behavior [PROPOSED] | Source evidence |
|---|---|---|
| Main nav | Navigate to valid route or anchor | Link labels visible |
| Quote button | Open quote/contact workflow | Header CTA visible |
| Hero service button | Scroll/navigate to services | CTA visible |
| Service card | Navigate to detail | Arrow action affordance visible |
| View all services | Navigate to complete listing | CTA visible |
| Review arrows | Navigate review set | Both arrows visible |
| Phone CTA | Initiate phone call | Phone number/call icon visible |
| Social icons | Open appropriate social profiles | Icons visible |
| Responsive menu | Open/close navigation drawer | Not visible; proposed |
| Form submission | N/A on shown homepage | No form visible |
| FAQ accordion | N/A on shown homepage | Only FAQ link visible |

## 8. Visual implementation caveats

1. **Reference scale:** Screenshot captures the entire page, and small text/details are compressed. Dimensions are visual estimates only.
2. **Photo crops:** Preserve subject placement when responsive. The hero needs panel equipment visible left and technician visible right.
3. **Overlay hierarchy:** Hero years-badge should float over image but not obscure the main work activity.
4. **Service text legibility:** Use dark gradient with white text; verify 4.5:1 contrast at lowest visible placement.
5. **Chamfered silhouettes:** Service cards and some supporting images feature deliberate diagonal corner geometry; normal `border-radius` alone will not fully match.
6. **Testimonials:** Reviewer chip intentionally overlaps review card bottom edge; reserve layout space to prevent collision.
7. **CTA / footer transition:** CTA image card overlaps the upper boundary of the dark footer. Achieve via layout composition rather than arbitrary negative margins at all breakpoints.
8. **Claims:** History, licensed-worker statistics, 4.9/5 rating, experience, emergency availability, service area and testimonials should be verified before publishing.
9. **Content omissions:** The screenshot contains no pricing table, embedded map, FAQ section, contact form or interior service page. Do not invent them as observed sections.

## 9. Accessibility / SEO structure [PROPOSED]

- One `h1` (`Trusted Power. Certified People.`); each subsequent section uses `h2`; service/feature titles use `h3`.
- `<main>` begins before hero, ends after CTA. Footer follows main. Use `id="about"`, `id="services"`, `id="testimonials"` as anchors.
- Provide a keyboard skip link to `#main-content`.
- All decorative arrows get hidden glyphs (`aria-hidden="true"`) with meaningful link names.
- For service tiles prefer a single link per card; keyboard focus must be visually obvious.
- Reviewer ratings: accessible numeric score rather than reading five repetitive star characters.
- Optimize LCP hero image with proper `sizes`, responsive `srcset`, modern formats; defer lower images.
- Metadata: unique homepage title, description, canonical URL after domain is known, OG image from approved branded asset.
- Structured data: add `LocalBusiness` or `Electrician` only when company address, phone, service area and claims are verified; avoid fabricating review aggregate markup.

## 10. Suggested build sequence

1. **Foundation:** create route/layout, typography, color tokens, container grid, buttons, images, focus states.
2. **Structure:** header, hero, about mosaic, service grid, values staircase, review cards, CTA, footer.
3. **Responsive:** mobile menu, stacking rules, image crops, benefit reflow, carousel viewports, CTA/footer overlap.
4. **Interactivity:** nav, services, phone action, carousel buttons; ensure target routes exist.
5. **Content pass:** approve all text, service names, metrics, reviews and number; replace placeholder imagery.
6. **QA:** viewport snapshots, Lighthouse/Core Web Vitals, contrast, keyboard, 200–400% zoom, touch, reduced motion.

## 11. Acceptance criteria

- [ ] Source section order is preserved with no extra invented homepage sections.
- [ ] Hero headline, about headline, services, four benefits, reviews, CTA and footer match observed hierarchy.
- [ ] Desktop services show three photographic cards with top-right yellow arrows.
- [ ] Desktop value cards are staggered rather than a plain uniform grid.
- [ ] Reviewer author chips overlap card bottoms without clipping.
- [ ] Final phone CTA has blue treatment and visually connects with dark footer.
- [ ] Mobile functionality has been designed and reviewed separately; do not claim screenshot fidelity at mobile breakpoints.
- [ ] Every visible control is keyboard usable with valid destination.
- [ ] Numbers, claims, customer quotes and image rights are verified for production.
- [ ] `design-system.md` tokens and components are applied consistently.

## 12. Open questions requiring source or stakeholder approval

- Original exact font and logo vector.
- Exact brand yellow, blue banner values and overlay gradients.
- Original high-resolution field photographs and avatar rights.
- Canonical URL/route design for FAQs, quote page and individual services.
- Actual mobile/tablet wireframe.
- Whether testimonial arrows scroll, loop, or paginate.
- Confirm business location, phone number, ratings, years in service and legal/certification claims.
- Footer social destinations and copyright string.

---

**Deliverable relationship:** `UI-structure.md` defines **what exists, where it belongs, and how it behaves**. `design-system.md` defines **how it looks and how shared components are implemented**.
