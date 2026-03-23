# Style: Scher

> **Paula Scher** — Bold typography IS the design. Type as image, color as emotion.

## Philosophy & Principles

Typography is painting. Letters are shapes. Scale is the most powerful tool. Don't be polite with type — make it HUGE, BOLD, COLORFUL. Design should be joyful, expressive, and unmistakable. Information becomes visual energy through maps, layers, and density.

### Core Principles

1. **Type as Image** — Typography isn't supporting content, it IS the content
2. **Scale is Power** — The bigger the type, the stronger the message
3. **Color as Emotion** — Rich, saturated palettes that evoke feeling
4. **Joyful Expression** — Design should be exuberant, not restrained
5. **Mix and Clash** — Multiple typefaces create visual richness

## Visual Characteristics

- MASSIVE display typography that fills the screen
- Multiple typefaces mixed boldly (serif + sans-serif + display)
- Rich, saturated color palette (maximal, not minimal)
- Type used as image and illustration
- Layered compositions with overlapping text
- High contrast and visual density
- Hand-lettered quality even in digital work

## Design Tokens

```json
{
  "meta": {
    "style": "scher",
    "version": "1.0.0",
    "generated": "2026-03-20"
  },
  "color": {
    "primary": { "value": "#E63946", "usage": "Vibrant red — emphasis, CTAs, headlines" },
    "secondary": { "value": "#1D3557", "usage": "Deep navy — structure, text, backgrounds" },
    "surface": { "value": "#FFFFFF", "usage": "Light backgrounds" },
    "surface-dark": { "value": "#1D3557", "usage": "Dark section backgrounds" },
    "muted": { "value": "#F1FAEE", "usage": "Mint cream — subtle backgrounds" },
    "accent": { "value": "#F4A261", "usage": "Warm orange — secondary accent" },
    "tertiary": { "value": "#2A9D8F", "usage": "Teal — tertiary accent" },
    "highlight": { "value": "#FCBF49", "usage": "Yellow — highlights, badges" },
    "text-primary": { "value": "#1D3557", "usage": "Headings on light backgrounds" },
    "text-light": { "value": "#FFFFFF", "usage": "Text on dark backgrounds" },
    "text-secondary": { "value": "#457B9D", "usage": "Supporting text" }
  },
  "typography": {
    "family": {
      "heading": "Playfair Display, DM Serif Display, serif",
      "body": "Inter, DM Sans, sans-serif",
      "display": "Anton, Bebas Neue, sans-serif",
      "mono": "IBM Plex Mono, monospace"
    },
    "scale": {
      "xs": "0.75rem",
      "sm": "0.875rem",
      "base": "1rem",
      "lg": "1.25rem",
      "xl": "1.5rem",
      "2xl": "2rem",
      "3xl": "3rem",
      "4xl": "4.5rem",
      "5xl": "6rem",
      "display": "8rem"
    },
    "weight": {
      "regular": 400,
      "bold": 700,
      "black": 900
    }
  },
  "spacing": {
    "unit": "8px",
    "scale": [0, 4, 8, 16, 24, 32, 48, 64, 96, 128]
  },
  "radius": {
    "none": "0",
    "sm": "4px"
  },
  "shadow": {
    "sm": "0 2px 4px rgba(0,0,0,0.1)",
    "md": "0 4px 12px rgba(0,0,0,0.15)",
    "colored": "0 4px 12px rgba(230,57,70,0.2)"
  },
  "motion": {
    "duration": {
      "fast": "150ms",
      "normal": "300ms",
      "dramatic": "800ms"
    },
    "easing": {
      "default": "cubic-bezier(0.22, 1, 0.36, 1)",
      "bounce": "cubic-bezier(0.34, 1.56, 0.64, 1)"
    }
  }
}
```

## Tailwind Configuration

```javascript
// tailwind.config.js extension for Scher style
module.exports = {
  theme: {
    extend: {
      colors: {
        scher: {
          primary: '#E63946',
          secondary: '#1D3557',
          surface: '#FFFFFF',
          'surface-dark': '#1D3557',
          muted: '#F1FAEE',
          accent: '#F4A261',
          tertiary: '#2A9D8F',
          highlight: '#FCBF49',
          'text-primary': '#1D3557',
          'text-light': '#FFFFFF',
          'text-secondary': '#457B9D',
        },
      },
      fontFamily: {
        heading: ['Playfair Display', 'DM Serif Display', 'serif'],
        body: ['Inter', 'DM Sans', 'sans-serif'],
        display: ['Anton', 'Bebas Neue', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      fontSize: {
        '5xl': ['6rem', { lineHeight: '1' }],
        display: ['8rem', { lineHeight: '0.9', letterSpacing: '-0.02em' }],
      },
      boxShadow: {
        colored: '0 4px 12px rgba(230,57,70,0.2)',
      },
      transitionTimingFunction: {
        scher: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
}
```

## Component Patterns

### Button

**Primary**
```
bg-[#E63946] text-white font-bold
text-lg px-8 py-4 uppercase tracking-wide
hover:scale-[1.03] hover:shadow-lg
focus:ring-3 focus:ring-[#E63946]/40 focus:outline-none
active:scale-[0.97]
transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
```

**Secondary**
```
bg-[#1D3557] text-white font-bold
text-lg px-8 py-4 uppercase tracking-wide
hover:bg-[#2A4A7F] hover:shadow-md
```

**Tertiary**
```
border-[3px] border-[#E63946] text-[#E63946] bg-transparent
font-bold text-lg px-8 py-4 uppercase tracking-wide
hover:bg-[#E63946] hover:text-white
```

### Card

**Light**
```
bg-white p-8
border-l-4 border-[#E63946]
```
- Heading: `font-heading text-3xl font-black text-[#1D3557]`
- Body: `font-body text-base text-[#457B9D]`

**Dark**
```
bg-[#1D3557] text-white p-8
border-t-4 border-[#E63946]
```
- Heading: `font-heading text-3xl font-black text-white`

**Colorful**
```
bg-[#F1FAEE] p-8
```
- Optional rotated text accent element

### Navigation

**Desktop**
```
bg-[#1D3557] text-white
flex items-center justify-between px-8 py-4
```
- Logo: `font-heading text-2xl font-black italic`
- Links: `font-bold text-base text-white/80 hover:text-white transition-colors`
- Active: `bg-[#E63946] text-white px-4 py-2 font-bold`

**Mobile**
```
fixed inset-0 bg-[#1D3557] z-50
flex flex-col items-start justify-center px-8
```
- Links: `font-display text-5xl font-black text-white hover:text-[#E63946] mb-6`

### Input

**Text Field**
```
w-full border-2 border-[#1D3557]/20 rounded-sm
px-4 py-3 text-base text-[#1D3557]
focus:border-[#E63946] focus:ring-2 focus:ring-[#E63946]/20 focus:outline-none
```
- Label: `font-bold text-sm text-[#1D3557] uppercase tracking-wide mb-2 block`

### Modal

**Dramatic**
```
bg-[#1D3557] text-white
max-w-lg p-8 shadow-xl
```
- Header: `font-heading text-3xl font-black`
- Animation: slide-up with scale

**Light**
```
bg-white max-w-lg p-8 shadow-xl
```
- Header with colored accent border-t-4

## Responsive Breakpoints

| Breakpoint | Width | Columns | Gutter | Behavior |
|-----------|-------|---------|--------|----------|
| mobile | <640px | 4 | 16px | Display type scales to 4xl, stack content, maintain bold colors |
| tablet | 640-1024px | 8 | 24px | Two-column with type-dominant hero sections |
| desktop | 1024-1440px | 12 | 32px | Full typographic expression, display at 8rem, overlapping text active |
| wide | >1440px | 12 | 48px | Fluid, type scales further, immersive full-width sections |

### Responsive Rules
- Display typography scales dramatically: 4xl mobile → 8rem desktop
- Color blocks remain full-bleed at all sizes
- Type-as-image compositions simplify on mobile but stay bold
- Never reduce to small, timid type — the smallest size should still feel confident

## Anti-Patterns

- **NO** timid, small, polite typography
- **NO** monochromatic palettes (needs color richness)
- **NO** excessive whitespace without typographic content
- **NO** generic stock imagery without typographic integration
- **NO** single-typeface monotony — mix serif and sans-serif
- **NO** everything the same size — hierarchy through dramatic scale contrast
- **NO** muted, desaturated colors — embrace vibrancy
- **NO** thin, light-weight fonts for headings

## Use Cases

**Best For:**
- Entertainment and media brands
- Marketing and advertising agencies
- Theater, concert, and event promotion
- Publishing and editorial design
- Music industry platforms
- Festival and cultural event branding
- Broadcast and streaming interfaces

**Avoid For:**
- Minimal tech products
- Medical and healthcare platforms
- Financial services and banking
- Government and institutional sites
- Data-heavy dashboards

## Cross-References

- `knowledge/design/STYLE_ROUTER.md` — Style selection
- `knowledge/design/style_fusion_engine_knowledge.md` — Compatibility: Brody (0.75), Munari (0.70), Abloh (0.65), Vignelli (0.65)
- `knowledge/system/validation_rules.md` — Quality checks
