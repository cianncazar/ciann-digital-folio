# Ciann Digital Portfolio — UI Style Guide

## 1. Visual Direction

The portfolio should feel:

```txt
Dark
Tech-focused
Creative
Clean
Personal
Slightly playful
Developer/designer-oriented
```

The uploaded Figma direction shows a black background, olive-green content panels, neon yellow/green highlights, rounded navigation pills, profile imagery, and tool/software icon badges.

The design should look like a personal digital identity for a designer/developer, not a generic corporate website.

---

## 2. Color System

### 2.1 Primary Colors

Use these colors as the main visual identity.

| Token | Color | Usage |
|---|---:|---|
| `background` | `#060605` | Main page background |
| `surface` | `#616C4F` | Main hero/profile card surface |
| `surface-light` | `#79835E` | Secondary olive panels |
| `surface-dark` | `#535531` | Darker olive panels/cards |
| `accent` | `#EDEF0D` | Active nav, main name, CTA highlight |
| `accent-soft` | `#AFE728` | Secondary accent, hover states |
| `text-primary` | `#F8F8F2` | Main text on dark surfaces |
| `text-muted` | `#C7CBB8` | Supporting body text |
| `border-accent` | `#EDEF0D` | Photo border, active underline, focus ring |

### 2.2 Extended Colors

Use sparingly.

| Token | Color | Usage |
|---|---:|---|
| `black` | `#000000` | Deep sections and nav buttons |
| `charcoal` | `#11120F` | Card interiors and admin panels |
| `olive-muted` | `#898D74` | Muted dividers, inactive states |
| `earth` | `#49372A` | Optional earthy accent |
| `blue-dark` | `#213443` | Optional project-type accent |

### 2.3 Color Usage Rules

```txt
Use black as the default page background.
Use olive surfaces for large content panels.
Use neon yellow only for high-priority highlights.
Use white/off-white for readable text.
Do not overuse the neon accent.
Do not use pure white panels unless intentionally breaking the theme.
```

---

## 3. Tailwind Color Tokens

Add these to `tailwind.config.ts`.

```ts
colors: {
  portfolio: {
    background: '#060605',
    black: '#000000',
    charcoal: '#11120F',
    surface: '#616C4F',
    surfaceLight: '#79835E',
    surfaceDark: '#535531',
    oliveMuted: '#898D74',
    accent: '#EDEF0D',
    accentSoft: '#AFE728',
    text: '#F8F8F2',
    textMuted: '#C7CBB8',
    earth: '#49372A',
    blueDark: '#213443',
  },
}
```

---

## 4. CSS Variables

Add this to `globals.css`.

```css
:root {
  --color-background: #060605;
  --color-black: #000000;
  --color-charcoal: #11120F;
  --color-surface: #616C4F;
  --color-surface-light: #79835E;
  --color-surface-dark: #535531;
  --color-olive-muted: #898D74;
  --color-accent: #EDEF0D;
  --color-accent-soft: #AFE728;
  --color-text: #F8F8F2;
  --color-text-muted: #C7CBB8;
  --color-border-accent: #EDEF0D;
}

body {
  background: var(--color-background);
  color: var(--color-text);
}
```

---

## 5. Typography

### 5.1 Recommended Fonts

Use:

```txt
Headings: Space Grotesk or Sora
Body: Inter
Code/technical labels: JetBrains Mono, optional
```

### 5.2 Typography Personality

The typography should feel modern and digital.

Use bold uppercase styling for:

```txt
Main name
Page labels
Section tags
Category labels
```

Use clean, readable body text for:

```txt
Bio
Project descriptions
Admin form labels
Case study content
```

### 5.3 Type Scale

```txt
Hero Name Desktop: 48–72px, bold, uppercase
Hero Name Tablet: 40–52px
Hero Name Mobile: 32–42px
Page Title: 40–56px
Section Title: 28–36px
Card Title: 20–26px
Body: 16–18px
Small Labels: 12–14px
Admin Form Text: 14–16px
```

### 5.4 Font Weights

```txt
Hero Name: 800–900
Navigation: 600–700
Section Headings: 700–800
Card Titles: 700
Body: 400–500
Labels: 600
```

---

## 6. Layout System

### 6.1 Page Container

```txt
Max width: 1180–1280px
Desktop horizontal padding: 32–48px
Tablet horizontal padding: 24px
Mobile horizontal padding: 16px
```

Use a centered layout on desktop.

### 6.2 Spacing Scale

```txt
4px  - micro spacing
8px  - tight elements
12px - icon/text gaps
16px - normal component spacing
24px - card padding mobile
32px - card padding desktop
48px - section spacing
72px - large section spacing
96px - hero spacing
```

### 6.3 Main Public Page Layout

The public pages should use:

```txt
Full black background
Top navigation
Centered content area
Large olive hero/profile card
Dark card interiors
Neon accent highlights
```

---

## 7. Header / Navigation

### 7.1 Desktop Header

Figma direction:

- Minimal top nav.
- Left or center navigation group.
- Active item uses neon yellow background or underline.
- Avatar illustration on the right.

Recommended structure:

```txt
[About Me] [Portfolio] [Contacts]                         [Avatar]
```

### 7.2 Nav Item Style

Default nav item:

```txt
Background: transparent or #11120F
Text: #F8F8F2
Border radius: 999px
Padding: 8px 14px
Font size: 13–14px
Font weight: 700
```

Active nav item:

```txt
Background: #EDEF0D
Text: #060605
```

Hover state:

```txt
Background: #AFE728
Text: #060605
```

### 7.3 Mobile Header

Use:

```txt
Logo/name or avatar on left
Menu button on right
Slide-down or full-screen dark menu
Large tap targets
```

---

## 8. Hero / About Card

### 8.1 Card Style

```txt
Background: #616C4F
Border radius: 12–20px
Padding desktop: 40–56px
Padding mobile: 24px
Border: 1px solid rgba(237, 239, 13, 0.18)
Shadow: subtle dark shadow
```

### 8.2 Hero Layout Desktop

```txt
Left: profile photo inside tall rounded frame
Right: name, bio, categories, skill icons, CTA buttons
```

### 8.3 Hero Layout Mobile

```txt
Stacked layout
Avatar/photo on top
Name below
Bio below
Skill icons wrap
CTA buttons full-width or stacked
```

### 8.4 Name Styling

```txt
Text: CIANN RENEL CAZAR
Color: #EDEF0D
Font weight: 800–900
Letter spacing: -0.03em to -0.01em
Line height: 0.95–1.05
Text transform: uppercase
```

---

## 9. Profile Image Style

The Figma shows a profile photo inside a custom rounded frame with neon accent border.

Recommended style:

```txt
Frame background: #11120F
Border: 2px solid #EDEF0D
Border radius: 999px 999px 24px 24px or 28px
Image object-fit: cover
Overlay: subtle black gradient at bottom
```

Image sizes:

```txt
Desktop: 260px x 340px
Tablet: 220px x 300px
Mobile: 180px x 240px
```

---

## 10. Category Pills

Use category pills for portfolio/work types.

Examples:

```txt
UI/UX Design
Graphic Design
Game Development
Web Development
```

Default pill:

```txt
Background: #11120F
Text: #F8F8F2
Border radius: 999px
Padding: 8px 14px
Font size: 12–13px
Font weight: 700
```

Active pill:

```txt
Background: #EDEF0D
Text: #060605
```

Muted pill:

```txt
Background: rgba(17, 18, 15, 0.65)
Text: #C7CBB8
```

---

## 11. Skill / Tool Icon Row

The Figma uses recognizable tool icons such as:

```txt
Figma
HTML5
JavaScript
Vue
Bootstrap
Photoshop
Illustrator
C#
C++
Unity
Unreal Engine
```

### Icon Badge Style

```txt
Container size: 36–44px
Background: #11120F or transparent
Border radius: 8–12px
Padding: 4–6px
Gap: 8–10px
```

### Rules

```txt
Keep icons consistent in size.
Do not stretch logos.
Add alt text to all icons.
Wrap icons on smaller screens.
Use tooltip labels only if helpful.
```

---

## 12. Portfolio Cards

### 12.1 Card Style

```txt
Background: #11120F
Border: 1px solid rgba(237, 239, 13, 0.12)
Border radius: 14–18px
Padding: 18–24px
Text color: #F8F8F2
Hover border: #EDEF0D
Hover transform: translateY(-2px)
Transition: 160–220ms ease
```

### 12.2 Card Content

Each project card should show:

```txt
Cover image
Category badge
Project title
Short description
Tool tags
View Project button/link
```

### 12.3 Empty Card Placeholder

Since the Figma portfolio page has placeholder stacked cards, use a clean placeholder state before real projects are added.

```txt
Dark card block
Subtle olive border
Skeleton text or TODO label
```

---

## 13. Buttons

### 13.1 Primary Button

```txt
Background: #EDEF0D
Text: #060605
Border radius: 999px
Padding: 12px 20px
Font weight: 800
Hover: #AFE728
```

### 13.2 Secondary Button

```txt
Background: #11120F
Text: #F8F8F2
Border: 1px solid rgba(237, 239, 13, 0.25)
Border radius: 999px
Padding: 12px 20px
Hover border: #EDEF0D
```

### 13.3 Ghost Button

```txt
Background: transparent
Text: #EDEF0D
Border: none
Hover text: #AFE728
```

---

## 14. Forms / Admin Input UI

The admin/input pages should match the dark portfolio theme but remain practical and readable.

### 14.1 Admin Background

```txt
Page background: #060605
Panel background: #11120F
Secondary panel: #1A1C16
Accent: #EDEF0D
```

### 14.2 Input Fields

```txt
Background: #060605
Border: 1px solid #535531
Text: #F8F8F2
Placeholder: #898D74
Focus border: #EDEF0D
Focus ring: rgba(237, 239, 13, 0.25)
Border radius: 10–12px
Padding: 12px 14px
```

### 14.3 Labels

```txt
Color: #F8F8F2
Font size: 14px
Font weight: 600
```

### 14.4 Help Text

```txt
Color: #C7CBB8
Font size: 12–13px
```

### 14.5 Error Text

```txt
Color: #FF6B6B
Font size: 12–13px
```

### 14.6 Admin Cards

```txt
Background: #11120F
Border: 1px solid rgba(237, 239, 13, 0.12)
Border radius: 16px
Padding: 20–24px
```

---

## 15. Contact Section

Use a simple dark/olive layout.

Recommended contact blocks:

```txt
Email
LinkedIn
GitHub
Behance / Dribbble, optional
Facebook / Instagram, optional
Resume download
```

Contact CTA style:

```txt
Large olive card
Neon yellow headline
Dark input fields if contact form is used
Primary neon submit button
```

---

## 16. Image Treatment

### 16.1 Profile Images

```txt
Use warm contrast.
Add subtle dark overlay if text sits near image.
Use accent border.
Avoid heavy filters.
```

### 16.2 Project Images

```txt
Use rounded corners.
Use consistent aspect ratio.
Recommended aspect ratios:
- Project card: 16:10 or 4:3
- Project hero: 16:9
- Gallery: masonry optional, but use simple grid for version 1
```

### 16.3 Avatar Illustration

Use the cartoon head/avatar as a recurring personal brand mark.

Possible placements:

```txt
Header right side
Loading state
Admin sidebar profile
404 page
Footer signature
```

---

## 17. Motion and Interaction

Keep animation minimal.

Allowed animations:

```txt
Button hover lift
Card hover lift
Nav active transition
Skill icon hover scale
Page fade-in
Filter transition
```

Avoid:

```txt
Heavy parallax
Overly complex cursor effects
Long loading animations
Too many moving icons
```

Recommended timing:

```txt
Fast hover: 150–200ms
Page transition: 250–350ms
Modal transition: 200ms
```

---

## 18. Responsive Rules

### Desktop

```txt
Hero card uses two columns.
Profile image on left.
Content on right.
Portfolio uses 3-column grid if enough content exists.
```

### Tablet

```txt
Hero card remains two columns if space allows.
Portfolio grid becomes 2 columns.
Nav may compress.
```

### Mobile

```txt
Hero card stacks vertically.
Name becomes smaller.
Skill icons wrap.
Buttons become full-width or stacked.
Portfolio cards become single column.
Admin forms become single column.
```

---

## 19. Component Style Summary

### Public Components

| Component | Style Direction |
|---|---|
| `SiteHeader` | Black background, pill nav, avatar mark |
| `HeroProfileCard` | Olive card, photo frame, neon name |
| `SkillIconRow` | Compact icon badges, wrap on mobile |
| `CategoryTabs` | Neon active pill, dark inactive pills |
| `ProjectCard` | Charcoal card, rounded, subtle neon hover |
| `ContactSection` | Olive/dark card, strong CTA |
| `SiteFooter` | Minimal, muted text, social links |

### Admin Components

| Component | Style Direction |
|---|---|
| `AdminSidebar` | Charcoal panel, neon active item |
| `AdminHeader` | Dark header, profile/avatar, quick actions |
| `ProjectForm` | Practical dark form, clear labels |
| `ImageUploader` | Dashed accent border, preview area |
| `DataTable` | Dark rows, subtle dividers, clear actions |
| `ConfirmDialog` | Charcoal modal, neon primary action |

---

## 20. Accessibility Style Rules

```txt
Never use neon yellow text on white.
Neon yellow works best on black or dark olive.
Keep body text off-white, not pure neon.
Use visible keyboard focus rings.
Do not rely on color alone for active/draft/published states.
Use labels for form fields.
Use alt text for profile photo, avatar, and tool icons.
```

Recommended focus ring:

```css
.focus-ring {
  outline: 2px solid #EDEF0D;
  outline-offset: 3px;
}
```

---

## 21. Example Tailwind Classes

### Main Page Shell

```tsx
<main className="min-h-screen bg-portfolio-background text-portfolio-text">
  <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    {/* content */}
  </div>
</main>
```

### Hero Card

```tsx
<section className="rounded-2xl border border-portfolio-accent/20 bg-portfolio-surface p-6 shadow-xl md:p-10">
  {/* hero content */}
</section>
```

### Active Nav Button

```tsx
<a className="rounded-full bg-portfolio-accent px-4 py-2 text-sm font-bold text-portfolio-background">
  About Me
</a>
```

### Project Card

```tsx
<article className="rounded-2xl border border-portfolio-accent/10 bg-portfolio-charcoal p-5 transition hover:-translate-y-0.5 hover:border-portfolio-accent">
  {/* project */}
</article>
```

### Admin Input

```tsx
<input className="w-full rounded-xl border border-portfolio-surfaceDark bg-portfolio-background px-4 py-3 text-portfolio-text placeholder:text-portfolio-oliveMuted focus:border-portfolio-accent focus:outline-none focus:ring-2 focus:ring-portfolio-accent/25" />
```

---

## 22. Design Do's and Don'ts

### Do

```txt
Use black generously.
Use olive panels as the main visual surface.
Use neon yellow for emphasis.
Keep cards clean and readable.
Use the avatar as a personal brand element.
Keep the admin pages practical.
Use strong contrast.
```

### Don't

```txt
Do not make every text neon yellow.
Do not use too many colors outside the palette.
Do not make admin forms too experimental.
Do not overcrowd the hero section.
Do not use tiny unreadable text.
Do not depend only on the incomplete Figma file; complete missing states logically.
```

---

## 23. Version 1 UI Checklist

```txt
[ ] Public pages use the dark/olive/neon visual direction.
[ ] Header matches the Figma navigation idea.
[ ] Hero card includes profile image, name, intro, categories, and skill icons.
[ ] Portfolio page includes category filters.
[ ] Project cards follow the dark card style.
[ ] Contact page matches the visual system.
[ ] Admin pages reuse the same theme but stay readable.
[ ] All forms have clear labels and focus states.
[ ] Mobile layout is fully usable.
[ ] Colors are stored as Tailwind tokens and CSS variables.
```
