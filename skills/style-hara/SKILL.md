# Style: Hara

> **Kenya Hara** — The design of emptiness, white as active space

## Philosophy & Principles

"Emptiness is not nothingness. It is a way of being." Kenya Hara designs through subtraction. White is not blank — it is full of possibility. The highest form of design is invisible design. Haptic, sensory experience. The MUJI aesthetic — the beauty of the ordinary, the power of restraint.

### Core Principles

1. **Emptiness as Fullness** — White space is the most powerful design element
2. **Subtraction Over Addition** — Remove until only the essential remains
3. **Invisible Design** — The best design is one you don't notice
4. **Material Honesty** — Respect the texture and quality of surfaces
5. **Quiet Confidence** — Communicate through restraint, not volume

## Visual Characteristics

- Overwhelming whitespace — DOMINANT, not decorative
- Near-monochromatic (white, off-white, light gray, ONE subtle warm accent)
- Delicate, thin typography (light weights only, never bold display)
- Paper-like textures and materiality
- Content floats in space with extreme breathing room
- Asymmetric but perfectly balanced compositions
- Borders almost invisible (1px, very light gray)

## Design Tokens

```json
{
  "meta": {
    "style": "hara",
    "version": "1.0.0",
    "generated": "2026-03-20"
  },
  "color": {
    "primary": { "value": "#333333", "usage": "Dark gray — primary text (never full black)" },
    "secondary": { "value": "#666666", "usage": "Supporting text, secondary elements" },
    "surface": { "value": "#FFFFFF", "usage": "Primary backgrounds" },
    "surface-alt": { "value": "#FAFAF8", "usage": "Warm off-white alternate sections" },
    "muted": { "value": "#F7F7F5", "usage": "Subtle background variations" },
    "accent": { "value": "#C4A882", "usage": "Warm gold — extremely subtle, rare use" },
    "border": { "value": "#EBEBEB", "usage": "Borders, dividers — barely visible" },
    "text-primary": { "value": "#333333", "usage": "Headings, body text" },
    "text-secondary": { "value": "#999999", "usage": "Supporting text, captions, timestamps" },
    "success": { "value": "#7BAE7F", "usage": "Success — muted green, not vibrant" },
    "error": { "value": "#C4756E", "usage": "Error — muted red, not alarming" }
  },
  "typography": {
    "family": {
      "heading": "Noto Sans, Source Sans Pro, sans-serif",
      "body": "Noto Sans, Source Sans Pro, sans-serif",
      "mono": "Noto Sans Mono, monospace"
    },
    "scale": {
      "xs": "0.75rem",
      "sm": "0.875rem",
      "base": "1rem",
      "lg": "1.125rem",
      "xl": "1.25rem",
      "2xl": "1.5rem",
      "3xl": "2rem",
      "display": "3.5rem"
    },
    "weight": {
      "light": 300,
      "regular": 400,
      "medium": 500
    },
    "lineHeight": {
      "tight": 1.2,
      "normal": 1.6,
      "relaxed": 1.8,
      "loose": 2.0
    }
  },
  "spacing": {
    "unit": "8px",
    "scale": [0, 4, 8, 16, 24, 32, 48, 64, 96, 128, 192, 256]
  },
  "radius": {
    "sm": "2px",
    "md": "4px",
    "lg": "6px"
  },
  "shadow": {
    "sm": "0 1px 2px rgba(0,0,0,0.02)",
    "md": "0 2px 4px rgba(0,0,0,0.03)",
    "lg": "0 4px 8px rgba(0,0,0,0.04)"
  },
  "motion": {
    "duration": {
      "fast": "400ms",
      "normal": "600ms",
      "slow": "1000ms"
    },
    "easing": {
      "default": "cubic-bezier(0.25, 0.1, 0.25, 1)",
      "gentle": "cubic-bezier(0.4, 0, 0.6, 1)"
    }
  }
}
```

## Tailwind Configuration

```javascript
// tailwind.config.js extension for Hara style
module.exports = {
  theme: {
    extend: {
      colors: {
        hara: {
          primary: '#333333',
          secondary: '#666666',
          surface: '#FFFFFF',
          'surface-alt': '#FAFAF8',
          muted: '#F7F7F5',
          accent: '#C4A882',
          border: '#EBEBEB',
          'text-primary': '#333333',
          'text-secondary': '#999999',
          success: '#7BAE7F',
          error: '#C4756E',
        },
      },
      fontFamily: {
        heading: ['Noto Sans', 'Source Sans Pro', 'sans-serif'],
        body: ['Noto Sans', 'Source Sans Pro', 'sans-serif'],
        mono: ['Noto Sans Mono', 'monospace'],
      },
      spacing: {
        '48': '192px',
        '64': '256px',
      },
      borderRadius: {
        sm: '2px',
        DEFAULT: '4px',
        lg: '6px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.02)',
        md: '0 2px 4px rgba(0,0,0,0.03)',
        lg: '0 4px 8px rgba(0,0,0,0.04)',
      },
      transitionDuration: {
        fast: '400ms',
        normal: '600ms',
        slow: '1000ms',
      },
      transitionTimingFunction: {
        hara: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
        gentle: 'cubic-bezier(0.4, 0, 0.6, 1)',
      },
    },
  },
}
```

## Component Patterns

### Button

**Primary**
```
bg-[#333] text-white rounded-sm
px-8 py-3 text-sm font-light tracking-wider
hover:bg-[#444] hover:opacity-90
focus:ring-1 focus:ring-[#333]/20 focus:ring-offset-4 focus:outline-none
active:opacity-80
transition-all duration-[600ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]
```

**Secondary**
```
border border-[#EBEBEB] text-[#333] bg-transparent rounded-sm
px-8 py-3 text-sm font-light tracking-wider
hover:border-[#333]/30
focus:ring-1 focus:ring-[#333]/10 focus:ring-offset-4
transition-all duration-[600ms]
```

**Ghost**
```
text-[#333] text-sm font-light
underline underline-offset-4 decoration-1 decoration-[#EBEBEB]
hover:decoration-[#333]
transition-all duration-[600ms]
```

**Key Rule**: NO bold text, NO uppercase, NO large buttons. Everything whispers.

### Card

**Default**
```
bg-white rounded-sm
border border-[#EBEBEB]
p-10 md:p-12 space-y-6
```
- No shadow by default
- Heading: `text-lg font-light text-[#333] leading-relaxed`
- Body: `text-sm font-light text-[#999] leading-loose`

**Borderless** — Separation through whitespace alone:
```
bg-[#FAFAF8] rounded-sm p-12
```

**Hover** (if interactive):
```
hover:shadow-sm transition-shadow duration-[600ms]
```

### Navigation

**Desktop**
```
border-b border-[#EBEBEB]/60
flex items-center justify-between px-12 py-6
```
- Logo: `text-base font-light text-[#333] tracking-wider`
- Links: `text-sm font-light text-[#999] hover:text-[#333] transition-colors duration-[600ms] gap-12`
- Active: `text-[#333] underline underline-offset-8 decoration-1`

**Mobile**
```
fixed inset-0 bg-white z-50
flex flex-col items-center justify-center
```
- Links: `text-xl font-light text-[#333] mb-8`
- Generous vertical spacing between items

### Input

**Text Field**
```
w-full border-b border-[#EBEBEB] bg-transparent
py-4 text-base font-light text-[#333]
placeholder:text-[#CCCCCC]
focus:border-b-[#333] focus:outline-none
transition-colors duration-[600ms]
```
- Label: `text-xs font-light text-[#999] mb-3 block`
- No background, no side borders, no radius

### Modal

**Container**
```
bg-white rounded-sm
max-w-md p-12
```
- Header: `text-lg font-light text-[#333] mb-4`
- Body: `text-sm font-light text-[#999] leading-relaxed`
- Overlay: `fixed inset-0 bg-white/80 backdrop-blur-xl`
- Animation: `opacity fade-in duration-[600ms]`

## Responsive Breakpoints

| Breakpoint | Width | Columns | Gutter | Behavior |
|-----------|-------|---------|--------|----------|
| mobile | <640px | 4 | 24px | Single column, generous margins, content narrow and centered |
| tablet | 640-1024px | 8 | 32px | Two columns max, whitespace increases not decreases |
| desktop | 1024-1440px | 12 | 48px | Full grid, content occupies max 60-70% of viewport width |
| wide | >1440px | 12 | 64px | max-w-[960px] mx-auto — content stays narrow, whitespace expands |

### Responsive Rules
- Content NEVER fills the full viewport width
- Whitespace increases as screen size increases (opposite of most frameworks)
- Typography scale barely changes — restraint at all sizes
- On mobile, increase vertical spacing between sections, don't compress it
- Navigation goes to minimal centered menu on mobile

## Anti-Patterns

- **NO** bold or heavy typography (font-bold, font-black)
- **NO** saturated or vibrant colors
- **NO** busy or dense layouts
- **NO** decorative elements or ornamentation
- **NO** strong shadows or depth effects
- **NO** dark backgrounds
- **NO** neon or vibrant accent colors
- **NO** UPPERCASE TEXT anywhere
- **NO** aggressive CTAs ("BUY NOW!", "SIGN UP FREE!")
- **NO** large display typography (max 3.5rem)
- **NO** multiple accent colors — one is enough

## Use Cases

**Best For:**
- Wellness and meditation apps
- Lifestyle and premium consumer brands
- Stationery and paper goods
- Gallery and museum websites
- Architectural portfolios
- Japanese-inspired brands
- Premium hospitality
- Mindfulness and self-care products

**Avoid For:**
- Information-dense dashboards
- Gaming and entertainment
- Children's products
- Nightlife and events
- Crypto/Web3 (too subtle)
- E-commerce with many products
- Data visualization platforms

## Cross-References

- `knowledge/design/STYLE_ROUTER.md` — Style selection
- `knowledge/design/style_fusion_engine_knowledge.md` — High compatibility: Vignelli (0.90), Munari (0.85), Crouwel (0.80)
- `knowledge/system/validation_rules.md` — Quality checks
