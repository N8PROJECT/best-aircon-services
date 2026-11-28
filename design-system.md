# Voltix — Design System

> **Status:** Reverse-engineered design specification based on the supplied single-page desktop screenshot (636 × 2048 px).  
> **Version:** 1.0 · 27 November 2026  
> **Language:** Indonesian documentation; preserve English UI copy from the reference.  
> **Scope:** Visual language, tokens, components, interaction states, responsive guidelines, accessibility, assets, and engineering handoff.

## 0. Accuracy contract

- **[OBSERVED]** = directly visible in the supplied screenshot.
- **[ESTIMATED]** = visually inferred; exact values cannot be measured reliably from a scaled screenshot.
- **[PROPOSED]** = engineering/design recommendation for states or viewports not shown.
- The screenshot is a **single long desktop composition** displayed at reduced scale. No mobile/tablet screenshot, source Figma, font file, icon library, image assets, or live interactions were provided. Do not treat recommendations as original design facts.
- Visible review metrics, customer names, dates, phone number, and certifications are **design-reference content, not independently verified business claims**. Replace with approved production data.
- The brand is **Voltix**. This system is intentionally separate from the prior GO-Soft example.

## 1. Visual DNA

| Element | Specification | Certainty |
|---|---|---|
| Personality | Reliable, safety-minded, practical, modern trades/service company | [OBSERVED/INTERPRETED] |
| Visual direction | Minimal editorial layout with strong industrial photography | [OBSERVED] |
| Dominant surface | Pure/off-white page and content sections | [OBSERVED] |
| Contrast | Near-black typography and dark footer | [OBSERVED] |
| Primary accent | Warm electric yellow / amber | [OBSERVED] |
| Secondary accents | Blue, coral/red, lime labels floating on hero image | [OBSERVED] |
| CTAs | Rounded yellow pill with separate dark circular arrow affordance | [OBSERVED] |
| Shape language | Medium rounded corners; distinctive diagonal cut/chamfer on service/media cards | [OBSERVED] |
| Density | Wide whitespace and generous section breaks | [OBSERVED] |
| Type | Contemporary neo-grotesk sans; bold, compact headlines | [OBSERVED]; exact font unknown |
| Photography | Electrical panels, tools, licensed tradespeople, solar, lighting, technicians | [OBSERVED] |

### 1.1 Brand principles [PROPOSED]

1. **Trust before hype** — use verifiable proofs, licensing information, and honest copy.
2. **Show actual work** — field photography has priority over generic abstract artwork.
3. **Make action immediate** — quote and phone actions easy to locate.
4. **Readable under pressure** — emergency-service information and CTAs have strong contrast.
5. **Keep the system restrained** — yellow is reserved for conversion and meaningful emphasis.

## 2. Design tokens

The following are a **proposed reproducible approximation**, not sampled original Figma values.

### 2.1 Color palette

| Token | Hex | Role | Evidence |
|---|---|---|---|
| `--color-ink` | `#080E13` | Primary text, dark actions, footer | [ESTIMATED] |
| `--color-footer` | `#030C13` | Footer background | [ESTIMATED] |
| `--color-white` | `#FFFFFF` | Main surfaces | [ESTIMATED] |
| `--color-page` | `#FAFAF9` | Off-white fallback | [PROPOSED] |
| `--color-text-muted` | `#686B6F` | Supporting descriptions | [ESTIMATED] |
| `--color-border` | `#E5E7E9` | Fine dividers and card outlines | [ESTIMATED] |
| `--color-card-cool` | `#F0F2F5` | Testimonial panels | [ESTIMATED] |
| `--color-card-warm` | `#F8F6F4` | Value proposition panels | [ESTIMATED] |
| `--color-accent` | `#FFC43B` | Buttons, badges, feature icons, star ratings | [ESTIMATED] |
| `--color-accent-hover` | `#EFB329` | Hover state | [PROPOSED] |
| `--color-blue` | `#71C6F5` | Hero floating label | [ESTIMATED] |
| `--color-coral` | `#FF7379` | Hero floating label | [ESTIMATED] |
| `--color-lime` | `#D9F53D` | Hero floating label | [ESTIMATED] |
| `--color-cta-blue` | `#00559D` | CTA banner image/overlay, not a global UI accent | [ESTIMATED] |
| `--color-focus` | `#1368CE` | Keyboard focus ring | [PROPOSED] |
| `--color-error` | `#B42318` | Form error or failure state | [PROPOSED] |
| `--color-success` | `#237A45` | Form success | [PROPOSED] |

**Important:** the screenshot uses **yellow**, not the orange from the user's earlier reference. The palette and typography should not be merged between brands.

### 2.2 Typography

| Role | Desktop style | Mobile proposal | Weight | Notes |
|---|---|---|---|---|
| `display` | 56–72px / 1.02–1.08 | 38–46px / 1.08 | 650–750 | Hero, short lines |
| `h2` | 40–48px / 1.10–1.16 | 30–36px / 1.15 | 650–750 | Section headings |
| `h3` | 24–30px / 1.18 | 22–26px / 1.2 | 650–700 | Subheadings |
| `body-lg` | 17–18px / 1.45–1.55 | 16–17px / 1.5 | 400 | Intro/copy |
| `body` | 15–16px / 1.5–1.6 | 15–16px / 1.55 | 400 | Standard text |
| `body-sm` | 13–14px / 1.4–1.5 | 13–14px / 1.5 | 400 | Supporting text |
| `label` | 12–14px / 1.3 | 12–14px / 1.3 | 500–650 | Chips, captions |
| `metric` | 52–68px / 1.0 | 42–56px / 1 | 600–750 | 100%, 4.9/5 |

- **[OBSERVED]** Headings look like a modern sans-serif rather than the serif display of the earlier design.
- **[PROPOSED]** `font-family: Inter, "Helvetica Neue", Arial, sans-serif;` is a practical substitute; **not** an identification of the original font.
- Use `font-variant-numeric: tabular-nums` for metrics.
- Avoid all-caps headings; the reference uses sentence/title case.
- For readable body text, target 55–80 characters per line.

### 2.3 Spacing scale [PROPOSED]

A 4px base rhythm with spacious section composition:

| Token | Value | Usage |
|---|---:|---|
| `space-1` | 4px | Micro gap |
| `space-2` | 8px | Icon/text offset |
| `space-3` | 12px | Label gap |
| `space-4` | 16px | Card internal spacing |
| `space-5` | 20px | Mobile gutters |
| `space-6` | 24px | Regular component gap |
| `space-8` | 32px | Grid gap / subsection spacing |
| `space-10` | 40px | Content grouping |
| `space-12` | 48px | Section inner spacing |
| `space-16` | 64px | Section separation |
| `space-20` | 80px | Desktop section separation |
| `space-24` | 96px | Large desktop separation |
| `space-28` | 112px | Generous editorial spacing |

### 2.4 Grid and container

| Rule | Desktop [ESTIMATED/PROPOSED] | Tablet [PROPOSED] | Mobile [PROPOSED] |
|---|---|---|---|
| Max-width | `1200px` | `100%` | `100%` |
| Outer gutters | `40–64px` | `32px` | `20px` |
| Standard column system | 12 columns | 8 columns | 4 columns |
| Service cards | 3 columns | 2 columns | 1 column |
| Testimonials | 3 visible cards | 2 visible | 1 visible |
| Story text | 2 columns | 2 / stacked | stacked |
| Header navigation | Inline | Conditional | Collapsible menu |
| Main section spacing | `80–112px` | `64–80px` | `48–64px` |

Reference canvas is centered on a gray preview background; **the gray outside the white page is presentation framing, not part of the product website** [OBSERVED].

### 2.5 Radii, borders, shadows, clipping

```css
:root {
  --radius-xs: 8px;
  --radius-sm: 12px;
  --radius-md: 18px;
  --radius-lg: 24px;
  --radius-pill: 999px;
  --border-subtle: 1px solid #E5E7E9;
  --shadow-float: 0 12px 30px rgb(0 0 0 / 0.09);
  --shadow-card: 0 6px 18px rgb(0 0 0 / 0.05);
}
```

- Hero photograph: broad rounded rectangular frame [OBSERVED].
- Service images: rounded cards with a diagonal chamfer at upper-right [OBSERVED].
- Supporting technician image: asymmetric/chamfered silhouette [OBSERVED].
- Testimonials: light-gray rounded cards; overlapping smaller author badges [OBSERVED].
- No heavy borders or glassmorphism throughout the main layout [OBSERVED].

For a chamfered card [PROPOSED]:

```css
.service-card__media {
  clip-path: polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 0 100%);
  border-radius: 20px;
}
```

`clip-path` and border radius may differ between browsers; use an SVG mask if pixel-perfect shape fidelity is required. The yellow arrow control should remain independently clickable outside clipping.

## 3. Buttons and actions

### 3.1 `Button / PrimaryPill`

**[OBSERVED]** A compact yellow capsule with dark text appears for `Explore our Service` and `View all Service`, paired with a dark circular diagonal-arrow icon at its right edge.

| Property | Specification |
|---|---|
| Background | `--color-accent` |
| Text | `--color-ink` |
| Shape | Full pill |
| Height | 44–52px [PROPOSED] |
| Padding | 18–24px inline [PROPOSED] |
| Paired icon | Black/dark circle; up-right arrow glyph |
| Hover | Darker yellow, arrow shifts 1–2px [PROPOSED] |
| Focus | Visible 2–3px ring; no dependence on color alone [PROPOSED] |
| Disabled | Muted, not clickable; retain readable contrast [PROPOSED] |

### 3.2 `Button / DarkPill`

**[OBSERVED]** Header button `Get a Quote`: dark background, light text, rounded pill. [PROPOSED] minimum height 44px.

### 3.3 `IconButton / ServiceArrow`

**[OBSERVED]** Standalone yellow circle with a black up-right arrow, visually hovering over each service card's top-right corner. It links to the corresponding detail page; ensure `aria-label` includes the service name [PROPOSED].

### 3.4 `IconButton / CarouselNav`

**[OBSERVED]** Testimonials have adjacent left outlined white circle and right filled dark circle. The visual state may indicate priority or enabled state; **do not assume** the left arrow is disabled solely because it is outlined.

### 3.5 `CallButton`

**[OBSERVED]** CTA includes a black/dark phone-number capsule and attached yellow round phone icon. Use a functional `tel:` link with the approved phone number [PROPOSED].

## 4. Component specifications

### 4.1 `SiteHeader`

**[OBSERVED]** Left logo `Voltix` with a lightning-bolt mark integrated into the word; right-aligned nav: `About`, `Services`, `Faq's`, `Contact`; final dark `Get a Quote` pill.

**[PROPOSED]** Semantic `<header>`, linked brand home, `<nav aria-label="Main navigation">`; 44px minimum touch targets; mobile menu button with correct `aria-expanded`; sticky header optional, **not evidenced**.

### 4.2 `HeroIntro`

**[OBSERVED]** Two-column top region: dominant two-line headline `Trusted Power. / Certified People.` on left; compact pitch and yellow service CTA on right. Large full-width photo sits beneath. Hero photo shows technician working at an electrical distribution panel.

Overlay elements:
- translucent gray floating years-of-experience tile at bottom-left, reading `15+ Yrs` with a row of overlapping portraits and a professional/licensing caption;
- three small tilted chips at upper-right in blue, coral, and lime with service benefit messages. Exact chip copy is not fully legible, so treat it as content to verify.

**[PROPOSED]** Image `object-fit: cover`, subject-focused positioning. Keep text as accessible DOM nodes; no essential information should exist only inside the image. Translucent metric tile must maintain contrast over photo.

### 4.3 `CompanyStory / About`

**[OBSERVED]** Heading `Electricians first. Salespeople never.` alongside introductory text about starting in 2009. Lower arrangement combines a technician group photograph, prominent `100%` licensed-electricians metric, `4.9/5` average review rating, and a second electrician photo. These elements are arranged asymmetrically with abundant whitespace and an internal fine divider.

**[PROPOSED]** Model story copy, metrics, and images as independent data slots; maintain reading order on smaller screens. Do not hard-code metrics unless business-approved.

### 4.4 `ServiceCard`

**[OBSERVED]** Three image-dominant cards with bottom gradient and white overlay text. Visible service names:

1. `Panel upgrades` — replace aging fuse box / undersized panel for modern loads.
2. `Whole-home rewiring` — replace older wiring; text mentions knob-and-tube or aluminum.
3. `Lighting design & install` — recessed lighting, dimmer circuits, and outdoor lighting.

**Card anatomy:** `image` → `dark bottom overlay` → `service title` → `1–2 line teaser` + `yellow circular arrow at upper-right`.

**[PROPOSED]** Aspect ratio approximately 0.8–0.9 (portrait). Use a single anchor wrapping content, unless a separate arrow is needed for keyboard focus. Do **not** nest links inside links. On hover apply subtle image scale `1.03`, without moving essential text. Provide dark gradient strong enough for white text WCAG contrast.

### 4.5 `ValueFeatureCard`

**[OBSERVED]** Four staggered pale warm rectangular cards with small circular yellow icons:

- `Safety first`
- `Skilled Experts`
- `24/7 Support`
- `Transparent Pricing`

A technician image, strong headline `Four things every client gets, no exceptions.`, and short quote occupy the remaining area. Cards step diagonally through the section rather than forming a standard 2×2 grid.

**[PROPOSED]** On narrow screens disable decorative staggered offsets and stack in meaningful reading order. Icon labels must always be textual, not icon-only.

### 4.6 `TestimonialCard`

**[OBSERVED]** A pale cool-gray rounded review panel with five yellow stars at top, paragraph, and separate author badge positioned partly below/overlapping the panel. Some author badges are white; the central badge is yellow. Visible authors include `J. Okafor`, `Dana Marchetti`, and `R. Huang`; their text must be checked before publishing.

**[PROPOSED]** Cards should avoid fixed heights that clip longer testimonials. Use `aria-label="5 out of 5 stars"` for an equivalent accessible rating, and hidden/decorative SVG stars if textual rating is already read. Carousel controls have accessible previous/next labels and preserve focus.

### 4.7 `Quote / Phone CTA Banner`

**[OBSERVED]** Wide, bright/dark-blue photographic banner near the bottom. Female electrician on left; white headline on right: `Have a job that needs a licensed electrician?` Below it, dark phone CTA with yellow circular phone icon. Large semi-transparent Voltix wordmark is embedded near the lower-right. The banner overlaps the start of the dark footer.

**[PROPOSED]** Implement as a separate `<section>` visually offset above footer; avoid using text baked into photograph. Use responsive gradient overlay behind heading, and ensure phone button works on mobile and desktop.

### 4.8 `SiteFooter`

**[OBSERVED]** Near-black footer with white Voltix logo, short company description and social circles at left; two sets of text links at right (`About`, `Services`, `Faq's`, `Contact` and `Panel upgrades`, `Rewiring`, `EV chargers`, `Emergency repairs`); subtle line/divider; copyright at bottom-right. Social icons appear to represent Facebook, X, and Instagram; confirm icon identities before production.

**[PROPOSED]** Semantic `<footer>`, headings for link groups in accessible markup even if visually hidden, valid social `aria-label`s, visible hover/focus styles, real destinations.

## 5. Imagery & iconography

**Image slots visible in screenshot [OBSERVED]:**

| ID | Description | Use |
|---|---|---|
| `hero-electric-panel` | Man in orange hard hat servicing industrial electrical cabinet | Hero |
| `about-team` | Three electricians/technicians collaborating with tablet | About lower-left |
| `about-technician` | Technician in white hard hat wiring panel | About lower-right |
| `service-panel-upgrades` | Worker by solar/electrical panel | Service 1 |
| `service-rewiring` | Orange hard-hat technician servicing cabinet | Service 2 |
| `service-lighting` | Worker installing hanging light fixture | Service 3 |
| `values-technician` | Female electrician using a tablet near a cabinet | Values section |
| `cta-female-electrician` | Female electrician with hard hat in blue light | Final banner |
| `hero-avatars` | Cluster of small circular team portraits | Hero floating tile |
| `testimonial-avatars` | Three small customer portraits | Review author badges |

Do not extract low-resolution screenshot crops as production images. Obtain licensed assets / original design exports. Set meaningful `alt` text when informative, or empty alt when purely decorative. **Do not claim the photo subjects are actual Voltix employees** without confirmation.

Iconography: thin-to-medium stroke up-right arrow, phone, shield, gear/star/technical expertise, headset/support, pricing/money, stars, lightning. Exact icon set not identifiable. [PROPOSED] use Lucide or a consistent 24px SVG family; do not mix multiple stroke systems.

## 6. Responsive behavior [PROPOSED; not visible in supplied image]

| Breakpoint | Behavior |
|---|---|
| `< 640px` | Single-column; collapsed nav; vertical hero; hero overlays relocated to avoid covering technician; services and testimonials scroll or stack; footer stacked |
| `640–767px` | Similar single-column with wider cards; two-up metrics optional |
| `768–1023px` | Two-column intro/story; two-up services with one full-width card if needed; 2 testimonials visible |
| `1024–1279px` | Three-up services; compact desktop nav; full-width CTA |
| `≥ 1280px` | Desktop editorial layout, asymmetric spacing, three cards and three testimonials |

**Specific layout fallbacks:**

- Hero: headline then description/CTA then photograph. Floating `15+ Yrs` tile becomes inline overlay only if legible; otherwise follows image.
- About: heading and paragraph become one column; then team image, 100%, 4.9/5, secondary image in logical order.
- Benefits: headline and intro precede image and four stacked cards. Avoid absolute positioning for essential content.
- CTA banner: maintain readable heading without obscuring subject; on mobile convert to vertically stacked image + blue content or a dedicated darker-gradient image crop.
- Footer: logo/company description first, nav and service link groups next, social and copyright last.

## 7. Accessibility and interaction requirements [PROPOSED]

- WCAG 2.2 AA baseline: standard text >= 4.5:1 contrast, large text >= 3:1; test yellow against white and dark ink rather than assuming all yellow combinations are sufficient.
- Minimum interactive target **24×24 CSS px**, preferably **44×44 px** for mobile.
- Full keyboard access: menu, services, carousel, CTA, footer, visible focus.
- Respect `prefers-reduced-motion`; never make carousel autoplay the only way to read reviews.
- Testimonial slider: native buttons, content controls, optional live region with restrained announcements; avoid unnecessary auto-advancing.
- If FAQs or quote form are added later, use appropriate accordion/form semantics; these are linked but **not shown as sections** in the screenshot.
- Photo overlays must not hide critical content at crop changes.
- The phone CTA must use production-verified number; screenshot number is not verified.
- Provide accurate alt text and avoid treating star symbols as five repetitive spoken words.
- Content, quote links, and metrics must be editable without changing component code.

## 8. Motion and states [PROPOSED]

| Element | Hover | Focus | Active / Other |
|---|---|---|---|
| Primary CTA | Yellow darkens; arrow nudges | Distinct ring | Slight press scale |
| Service card | Image zoom / text remains static | Visible ring around full card | Navigate to detail |
| Carousel nav | Background contrast change | Strong ring | Previous/next item |
| Menu item | Underline / opacity | Ring/underline | `aria-current="page"` where relevant |
| Social link | Border/icon contrast | Ring | Open valid destination |

Suggested timings: `150ms` hover, `220–300ms` image transform, eased with `cubic-bezier(.2,.8,.2,1)`. No animation behavior can be confirmed from the static screenshot.

## 9. Production-ready CSS variables [PROPOSED]

```css
:root {
  --font-sans: Inter, "Helvetica Neue", Arial, sans-serif;
  --color-ink: #080e13;
  --color-footer: #030c13;
  --color-white: #fff;
  --color-page: #fafaf9;
  --color-text-muted: #686b6f;
  --color-border: #e5e7e9;
  --color-card-cool: #f0f2f5;
  --color-card-warm: #f8f6f4;
  --color-accent: #ffc43b;
  --color-accent-hover: #efb329;
  --color-focus: #1368ce;
  --space-section: clamp(3rem, 7vw, 7rem);
  --container: 1200px;
  --gutter: clamp(1.25rem, 4vw, 4rem);
  --radius-card: 20px;
  --radius-pill: 999px;
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; color: var(--color-ink); background: var(--color-white); font-family: var(--font-sans); }
.container { width: min(calc(100% - 2 * var(--gutter)), var(--container)); margin-inline: auto; }
.section { padding-block: var(--space-section); }
:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 4px; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
```

## 10. Component variant inventory

```text
Logo                / light | dark
Navigation          / desktop | mobile [PROPOSED]
Button              / primary-yellow | dark | icon-yellow | carousel-ghost | carousel-dark | phone
Badge               / tilted-blue | tilted-coral | tilted-lime | metric-frosted | reviewer-white | reviewer-yellow
ImageFrame          / rounded-wide | chamfered-portrait | chamfered-support
Metric              / large-number | rating | experience-overlay
ServiceCard         / image-overlay
ValueFeatureCard    / icon-text
TestimonialCard     / review-with-author-chip
CTA                 / full-bleed-blue-phone
Footer              / dark
```

## 11. Token & component QA checklist

- [ ] Confirm font family in actual Figma/source.
- [ ] Extract exact color values from design file rather than screenshot approximation.
- [ ] Confirm layout width, paddings, aspect ratios and image masks at target viewport.
- [ ] Replace images with original licensed assets.
- [ ] Verify all copy, metrics, rating claims, review permissions and contact information.
- [ ] Validate contrast over every image position.
- [ ] Confirm all buttons and navigation destinations.
- [ ] Build and test mobile/tablet layouts; none were supplied.
- [ ] Test keyboard, touch, screen reader and reduced-motion settings.
- [ ] Use the separate `UI-structure.md` for section order, component hierarchy and data schema.
