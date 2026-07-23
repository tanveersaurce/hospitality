---
name: Insight Elite
colors:
  surface: '#111412'
  surface-dim: '#111412'
  surface-bright: '#373a37'
  surface-container-lowest: '#0c0f0d'
  surface-container-low: '#191c1a'
  surface-container: '#1d201e'
  surface-container-high: '#282b28'
  surface-container-highest: '#323533'
  on-surface: '#e1e3df'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e1e3df'
  inverse-on-surface: '#2e312f'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#b4ccbb'
  on-secondary: '#203529'
  secondary-container: '#364c3e'
  on-secondary-container: '#a3bbaa'
  tertiary: '#d1cec9'
  on-tertiary: '#31312d'
  tertiary-container: '#b5b3ae'
  on-tertiary-container: '#464541'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#d0e9d6'
  secondary-fixed-dim: '#b4ccbb'
  on-secondary-fixed: '#0a2014'
  on-secondary-fixed-variant: '#364c3e'
  tertiary-fixed: '#e5e2dc'
  tertiary-fixed-dim: '#c9c6c1'
  on-tertiary-fixed: '#1c1c18'
  on-tertiary-fixed-variant: '#474743'
  background: '#111412'
  on-background: '#e1e3df'
  surface-variant: '#323533'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-lg:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
  label-sm:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 32px
  margin-desktop: 80px
  margin-mobile: 24px
---

## Brand & Style

The design system embodies the essence of "Insight by Harsh" — a bridge between high-stakes financial advisory and the curated world of 5-star hospitality. The visual identity is built on three pillars: **Discretion, Precision, and Heritage.**

The style is a fusion of **Corporate Minimalism** and **Tactile Luxury**. It leverages expansive white space (or "dark space" in this context) to allow high-value content to breathe, mirroring the feeling of entering a grand hotel lobby. Visual elements are refined and intentional, avoiding clutter to maintain a sense of calm authority. The narrative focuses on the transition from "Forest-to-Vault"—moving from deep, organic greens into the warm, secure glow of gold and tan accents.

The target audience consists of institutional investors and property developers who value sophistication and specialized expertise over generic consulting. The UI should feel like a bespoke concierge service: effortless, responsive, and premium.

## Colors

The palette is rooted in a deep, atmospheric dark mode that differentiates the brand from the "SaaS blue" of competitors.

- **Primary (Champagne Gold):** Used exclusively for high-priority calls to action, active states, and critical data points. It represents the "Insight" and the "Value" provided by the advisory.
- **Secondary (Deep Forest):** A sophisticated green that serves as the mid-tone background layer. It provides more depth than a standard black and creates an organic, high-end feel.
- **Neutral (Obsidian):** The foundation for backgrounds, providing a sense of permanence and strength.
- **Accent (Cream/Bone):** Replaces pure white for typography to reduce eye strain and add a vintage, paper-like warmth to the digital experience.

Gradients should be used sparingly, primarily to simulate depth on surfaces, moving from `#1A2F23` at the top-left to `#0C0F0D` at the bottom-right of large containers.

## Typography

The typography system relies on the interplay between the editorial elegance of **Playfair Display** and the modern, geometric clarity of **Montserrat**.

- **Headlines:** Use Playfair Display for all major section headers and display text. It should feel literary and authoritative. Use a slight negative letter-spacing for larger display sizes to maintain a tight, professional look.
- **Body Text:** Use Montserrat for all long-form content and data. The generous x-height ensures readability even on dark backgrounds.
- **Labels & Microcopy:** Labels should be set in Montserrat with increased letter-spacing and uppercase styling to denote hierarchy without needing large font sizes.
- **Hierarchy Rule:** Never mix two serif fonts. Ensure that all interactive elements (buttons, inputs) utilize the sans-serif family for functional clarity.

## Layout & Spacing

The layout philosophy follows a **Fluid Fixed Grid**. While the content sits within a max-width container to preserve line lengths for readability, the background elements and decorative flourishes (like thin dividers) should bleed to the edges of the viewport.

- **The 8px Grid:** All internal component spacing (padding, gaps) must be multiples of 8px.
- **Vertical Rhythm:** Use generous vertical padding (minimum 120px) between sections to evoke a sense of luxury and focus.
- **The "Editorial" Column:** For advisory articles and insights, use a centered 8-column layout (approx 800px) to maximize focus and minimize scanning fatigue.
- **Dividers:** Use 1px borders with 20% opacity of the Accent color. Dividers should feel like "whispers"—structuring the page without obstructing the flow.

## Elevation & Depth

This design system avoids heavy drop shadows, opting instead for **Tonal Elevation** and **Glassmorphism**.

1.  **Base Layer:** Deep Obsidian (#0C0F0D).
2.  **Surface Layer:** Semi-transparent Forest Green (#1A2F23 at 60% opacity) with a 16px backdrop-blur. This "Glass" effect should be used for navigation bars and floating cards to create a sense of light passing through a high-end space.
3.  **Accent Elevation:** For primary interactive elements, use a "Glow" rather than a shadow—a soft, low-opacity outer blur of the Primary Gold color to suggest importance.
4.  **Dividers:** Hairline borders (1px) are the primary tool for separation, keeping the UI light and architectural.

## Shapes

The shape language is defined by **Softened Geometry**. 

- **Primary Components:** Buttons and status chips utilize a "Pill-shaped" (Full Radius) approach to feel approachable and modern.
- **Containers:** Content cards and image frames use a 1rem (16px) corner radius. This is soft enough to feel "premium" but sharp enough to maintain a professional, architectural structure.
- **Interactive States:** On hover, shapes may slightly expand (1-2%) to provide tactile feedback, mimicking the "squishy" high-end feel of luxury hospitality interfaces.

## Components

- **Buttons:** 
  - *Primary:* Pill-shaped, Gold background, dark text. No border.
  - *Secondary:* Pill-shaped, transparent background, 1px Gold border, Gold text.
- **Cards:** 
  - Glass-morphic background (Forest Green @ 40% with blur). 
  - 1px border at 10% white to define the edge. 
  - Soft 16px corner radius.
- **Input Fields:** 
  - Underline style or ghost-input (only a bottom border) to maintain a minimal, high-end stationery aesthetic. 
  - Active state transitions the border from 20% opacity to 100% Primary Gold.
- **Lists:** 
  - Minimalist styling with custom Gold chevron icons. 
  - Generous 24px vertical padding between items.
- **Chips/Badges:** 
  - Small, pill-shaped, used for "Investment Type" or "Status". 
  - Subtle dark green background with Gold text for a "monogrammed" look.
- **Visual Flourishes:** 
  - Use high-quality, desaturated photography of hotel interiors and architectural details. 
  - Apply a subtle dark-green overlay to all imagery to ensure text legibility and brand consistency.