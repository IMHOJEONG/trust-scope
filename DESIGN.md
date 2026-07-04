---
name: TrustScope
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#b9caca'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#849495'
  outline-variant: '#3a494a'
  surface-tint: '#00dce5'
  primary: '#e9feff'
  on-primary: '#003739'
  primary-container: '#00f5ff'
  on-primary-container: '#006c71'
  inverse-primary: '#00696e'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  tertiary: '#fff9f6'
  on-tertiary: '#472a00'
  tertiary-container: '#ffd7aa'
  on-tertiary-container: '#895600'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#63f7ff'
  primary-fixed-dim: '#00dce5'
  on-primary-fixed: '#002021'
  on-primary-fixed-variant: '#004f53'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system is engineered for developers and security professionals who require precision, clarity, and a sense of technical authority. The brand personality is "Clinical Cyber-Intelligence"—an aesthetic that feels like a high-end IDE crossed with a secure operations center (SOC) dashboard. 

The visual style utilizes a **Modern-Dark** foundation with **Glassmorphic** accents and **Technical Minimalism**. It prioritizes legibility of complex data over decorative elements. Surfaces use subtle transparency and backdrop blurs to maintain context, while crisp, 1px borders define functional boundaries. The emotional response is one of controlled power: the UI should feel fast, secure, and infinitely customizable.

## Colors
The palette is rooted in a deep "Obsidian" scale to reduce eye strain during long-form technical analysis.

- **Primary (Neon Cyan):** Reserved for high-intent actions, active states, and focus indicators.
- **Success (Emerald Green):** Indicates passed security checks, valid tokens, and healthy systems.
- **Warning (Amber):** Highlights potential vulnerabilities or non-critical configuration issues.
- **Critical (Coral Red):** Marks failed authentication, security breaches, or destructive actions.
- **Neutral/Background:** A range of slates and charcols. The base background is a near-black slate to provide maximum contrast for the cyber-accents.

## Typography
This design system employs a dual-font strategy to distinguish between UI orchestration and data content. 

**Geist** is used for all functional UI elements, headers, and navigation. Its geometric clarity maintains a modern, "tech-first" feel. **JetBrains Mono** is the workhorse for all data-heavy areas, including JSON payloads, JWT tokens, log outputs, and terminal views. Use `label-caps` for table headers and section metadata to reinforce the technical, categorized nature of the information.

## Layout & Spacing
The layout follows a **Fluid-Fixed hybrid model**. On desktop, content is contained within a 1440px max-width container with a 12-column grid. On mobile, the grid collapses to a single column with 16px side margins.

A rigorous 4px baseline grid ensures vertical rhythm. Spacing between tool modules (cards) should be 24px to allow the glassmorphic shadows to breathe. Use "Stack" logic for vertical spacing: 8px between related inputs, 16px between logical groups, and 32px between major sections. Tabbed interfaces within cards should stretch to the full width of the container to maximize space for code viewing.

## Elevation & Depth
Depth is conveyed through **Tonal Layering** and **Backdrop Blurs** rather than traditional drop shadows.

1.  **Base (Level 0):** The primary background (#0F172A).
2.  **Surface (Level 1):** Card containers use a slightly lighter slate with a 1px border (`rgba(255,255,255,0.1)`).
3.  **Overlay (Level 2):** Modals and dropdowns use a semi-transparent background with a 12px backdrop-blur to create a "glass" effect that keeps the underlying security context visible.
4.  **Interaction:** Hover states on interactive elements should trigger a subtle inner glow or a 1px primary-color border-bottom, rather than lifting the element.

## Shapes
The design system uses a **Soft-Technical** approach to corners. A consistent 4px (`0.25rem`) radius is applied to buttons, input fields, and small UI components to keep the look sharp and precise. Larger containers, such as tool modules or cards, use an 8px (`0.5rem`) radius to provide a subtle visual distinction from the internal elements. Status pips and checkboxes should remain strictly square or circular to denote functional clarity.

## Components
- **Buttons:** Primary buttons use a solid Neon Cyan fill with dark slate text. Secondary buttons use a ghost style with a 1px border and cyan text.
- **Code Blocks:** Displayed in containers with a slightly darker background than the card surface. Syntax highlighting must use the system's semantic colors (Green for strings, Amber for keys, etc.).
- **Security Scans:** Use a linear horizontal progress bar. The bar color shifts from Cyan to Green upon successful completion, or turns Red if a vulnerability is detected.
- **Input Fields:** Use a monospaced font for all text entry. The focus state is a 1px Neon Cyan border with a subtle outer "aura" glow.
- **Tabs:** Underline style with the active tab highlighted in Neon Cyan. Use JetBrains Mono for tab labels to emphasize the technical nature of the content switch.
- **Chips/Badges:** Small, low-profile indicators with light backgrounds and high-contrast text for displaying "Scopes," "Permissions," or "Status."
