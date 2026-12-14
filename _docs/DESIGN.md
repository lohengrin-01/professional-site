---
name: Atelier Minimal
colors:
  surface: '#f9f9fb'
  surface-dim: '#d9dadc'
  surface-bright: '#f9f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f5'
  surface-container: '#edeef0'
  surface-container-high: '#e8e8ea'
  surface-container-highest: '#e2e2e4'
  on-surface: '#1a1c1d'
  on-surface-variant: '#45474a'
  inverse-surface: '#2f3132'
  inverse-on-surface: '#f0f0f2'
  outline: '#76777b'
  outline-variant: '#c6c6ca'
  surface-tint: '#5d5e62'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1a1c1f'
  on-primary-container: '#838487'
  inverse-primary: '#c6c6ca'
  secondary: '#505f7b'
  on-secondary: '#ffffff'
  secondary-container: '#ceddff'
  on-secondary-container: '#52617e'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#121c29'
  on-tertiary-container: '#7b8494'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e6'
  primary-fixed-dim: '#c6c6ca'
  on-primary-fixed: '#1a1c1f'
  on-primary-fixed-variant: '#45474a'
  secondary-fixed: '#d6e3ff'
  secondary-fixed-dim: '#b7c7e8'
  on-secondary-fixed: '#0b1b35'
  on-secondary-fixed-variant: '#384762'
  tertiary-fixed: '#d9e3f5'
  tertiary-fixed-dim: '#bdc7d8'
  on-tertiary-fixed: '#121c29'
  on-tertiary-fixed-variant: '#3e4755'
  background: '#f9f9fb'
  on-background: '#1a1c1d'
  surface-variant: '#e2e2e4'
typography:
  display:
    fontFamily: Newsreader
    fontSize: 4.5rem
    fontWeight: '400'
    lineHeight: 4.75rem
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Newsreader
    fontSize: 2.75rem
    fontWeight: '400'
    lineHeight: 3rem
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Newsreader
    fontSize: 3rem
    fontWeight: '400'
    lineHeight: 3.5rem
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Newsreader
    fontSize: 2rem
    fontWeight: '400'
    lineHeight: 2.5rem
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Newsreader
    fontSize: 2rem
    fontWeight: '400'
    lineHeight: 2.5rem
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Hanken Grotesk
    fontSize: 1.25rem
    fontWeight: '600'
    lineHeight: 1.75rem
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: 1.875rem
    letterSpacing: '0'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: 1.625rem
    letterSpacing: '0'
  body-sm:
    fontFamily: Hanken Grotesk
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: 1.375rem
    letterSpacing: 0.005em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: '500'
    lineHeight: 1rem
    letterSpacing: 0.06em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 0.6875rem
    fontWeight: '400'
    lineHeight: 0.875rem
    letterSpacing: 0.08em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-desktop: 2.5rem
  margin: 1.25rem
  margin-tablet: 2.5rem
  margin-desktop: 4rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
  space-2xl: 4rem
  space-3xl: 6rem
---

## Brand & Style

This design system establishes an exacting, museum-grade portfolio experience tailored for hybrid creative technologists, staff-level product designers, and design engineers. The aesthetic merges editorial discipline with Swiss functionalism: disciplined asymmetric whitespace, calibrated typographic hierarchies, and bespoke micro-surfaces. 

The emotional signature is quiet confidence—eschewing gratuitous flair or aggressive styling to let deep case studies, high-resolution imagery, and architectural systems speak with clarity. The UI embraces a high-craft minimalist doctrine featuring hairline boundary lines, rich charcoal ink tones against warm chalk backgrounds, and deliberate, kinetic restraint.

## Colors

The palette is rooted in tonal warmth and editorial contrast, balancing ink-dense charcoals with atmospheric neutrals.

- **Primary (`#121417`)**: Deep Carbon. Used for high-contrast typographic hierarchy, active status indicators, high-emphasis button fills, and structural rules.
- **Secondary (`#43526E`)**: Muted Slate Indigo. Applied to interactive focus states, taxonomy tags, secondary metadata, and curated link accents without compromising visual serenity.
- **Tertiary (`#8B95A5`)**: Atmospheric Zinc. Dedicated to low-contrast boundary lines, subtle dividers, caption typography, and inactive control states.
- **Neutral (`#F9F9FB`)**: Alabaster Chalk. The primary canvas substrate, engineered to eliminate clinical blue-white glare while retaining maximum optical brightness.

Subtle warm zinc tints (`#EAECEF` and `#F2F4F7`) provide low-contrast card fills and hover planes.

## Typography

The typographic hierarchy creates a deliberate dialogue between literary intellect and engineering precision:

- **Editorial Serifs (Newsreader)**: Deployed across `display` and `headline` tiers. It introduces an organic, crafted character reminiscent of monographs and architectural journals, featuring expressive italic alternates for pull quotes and highlights.
- **Neo-Grotesque Sans (Hanken Grotesk)**: Powers `body` typography with neutral, unmannered geometry that ensures high legibility in dense case study documentation, design narratives, and technical rationale.
- **Technical Monospace (JetBrains Mono)**: Handles all metadata, dates, role tags, code snippets, project metrics, and navigation labels. Always set with subtle uppercase tracking to reinforce structural calibration.

## Layout & Spacing

The layout is grounded in a rigorous 12-column fluid grid system pinned to a maximum container width of `1280px` (`80rem`), centered on wide displays with extensive canvas margins:

- **Mobile (< 768px)**: 4 columns, `margin: 1.25rem`, `gutter: 1.5rem`. Layout conforms to single-column vertical flows with stacked metadata.
- **Tablet (768px - 1024px)**: 8 columns, `margin-tablet: 2.5rem`, `gutter: 2rem`. Case studies split between project meta sidebars and project media.
- **Desktop (> 1024px)**: 12 columns, `margin-desktop: 4rem`, `gutter-desktop: 2.5rem`. Asymmetric column arrangements (e.g., 4-column overview anchored to 8-column visual spreads).

Rhythm adheres to a strict 4px base increment. Vertical whitespace between major project modules leverages `space-2xl` and `space-3xl` to preserve distinct narrative chapters.

## Elevation & Depth

This design system rejects heavy drop shadows in favor of **low-contrast outlines** and **tonal planar layering**:

- **Subsurface Outlines**: Containers and cards rely on razor-sharp, 1px borders using `rgba(18, 20, 23, 0.08)` on default backgrounds and `rgba(18, 20, 23, 0.12)` upon focus or hover.
- **Ambient Shadow Lift**: Interactive overlays, flyout menus, and selected case study cards introduce an ultra-fine, diffused shadow: `0 12px 32px -8px rgba(18, 20, 23, 0.05), 0 1px 2px 0 rgba(18, 20, 23, 0.02)`.
- **Frosted Blur Surfaces**: Floating navigational bars and fixed headers employ glassmorphic backdrop-filters (`backdrop-filter: blur(12px) saturate(180%)`) backed by `rgba(249, 249, 251, 0.82)` to let underlying editorial layouts subtly wash through during scroll.

## Shapes

The shape vocabulary uses the `Soft` standard (`roundedness: 1`), keeping elements grounded, architectural, and restrained:

- Base interactive inputs, chips, and small panels utilize `0.25rem` (`4px`) radii.
- Medium components, gallery media tiles, and content cards scale up to `rounded-lg` (`0.5rem` / `8px`).
- Heavy modals and full-viewport project wrappers employ `rounded-xl` (`0.75rem` / `12px`).
- Pills are strictly reserved for live project status tags (e.g., "Available for Q3", "Design Systems Engineer") and circular media controls.

## Components

### Buttons
- **Primary**: Solid Deep Carbon (`#121417`) fill, white text, 4px corner radius, padding `0.75rem 1.5rem`. Text styled with `Hanken Grotesk` medium 14px. On hover: slight luminance lift (`#22262B`) and subtle -1px Y-axis translation.
- **Secondary / Minimal**: Transparent background, 1px border (`rgba(18, 20, 23, 0.15)`), charcoal text. On hover: border transitions to `#43526E` with background warming to `#F2F4F7`.
- **Text / Inline**: Understated underline anchored 3px below baseline with 1px stroke at 30% opacity, transitioning to 100% opacity on hover.

### Chips & Metadata Tags
- Built using `JetBrains Mono` at `label-md` (`12px`), uppercase.
- Neutral fill (`#F2F4F7`), 1px border (`rgba(18, 20, 23, 0.06)`), 4px radius, horizontal padding `0.625rem`, vertical padding `0.25rem`.

### Project Cards
- Crisp container using 1px hairline border (`rgba(18, 20, 23, 0.08)`) and `0.5rem` border radius. 
- Integrated 16:10 or 4:3 media container with subtle inner border tint.
- Metadata block stacked beneath with project title in `headline-md` (`Newsreader`), role summary in `body-sm`, and project year badge in monospace.
- Hover interaction triggers an imperceptible image zoom (1.02x scale over 400ms cubic-bezier) and a transition of the hairline border to the secondary indigo tone.

### Lists & Index Views
- Minimalist editorial index layout for archives and writing. 
- Border-top hairline separating list items.
- 3-column horizontal alignment on desktop: Date/Category (`label-md`), Article/Project Title (`headline-sm`), and Context/Action link (`label-md`).
- Row hover triggers full-row background transition to `rgba(67, 82, 110, 0.03)` with an rightward arrow translate.

### Form Inputs
- Bordered baseline or boxed input using `0.25rem` radius, light zinc background (`#F9F9FB`), 1px border (`rgba(18, 20, 23, 0.12)`).
- Focus state: border shifts to Deep Slate Indigo (`#43526E`) with zero fuzzy halo, replacing typical focus rings with an exact 1px outer ring offset.
- Floating monospace labels positioned cleanly above input bounds.

### Case Study Modules
- **Metric Highlights**: Giant monospace data points with tiny uppercase descriptors underneath.
- **Side-by-side Code/Spec Panels**: Dark mode encapsulated code blocks (`#0E1012`) paired with editorial light mode descriptive prose on desktop.