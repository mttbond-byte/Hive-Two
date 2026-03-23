# Style: Brody

> **Neville Brody** — Punk typography meets digital expression

## Philosophy & Principles

Neville Brody's work challenges convention by making typography an art form in its own right. Type is not merely for reading — it is a visual, expressive, cultural force. Raw energy meets deliberate composition. The philosophy: break the grid, but know the grid you're breaking.

### Core Principles

1. **Typography as Expression** — Letters are visual elements first, readable glyphs second
2. **Challenge Convention** — If it's been done before, question whether it should be done again
3. **Controlled Chaos** — Raw energy channeled through deliberate compositional decisions
4. **Cultural Context** — Design exists within and responds to culture, music, politics
5. **Dark Confidence** — Moody palettes that project authority and edge

### Design Philosophy

- Every typeface choice is a statement
- Asymmetry creates tension and visual interest
- Overlapping elements suggest depth and movement
- Texture and grain give digital work a physical quality
- Photography is used as texture, not just illustration

## Visual Characteristics

- Custom/experimental typefaces (Druk, GT America, Anton as modern equivalents)
- Mixed type sizes and weights in unexpected arrangements
- Dark, moody color palettes with electric accent colors
- Strong editorial layouts with asymmetric composition
- Texture, grain, and rawness — never flat or sterile
- Overlapping elements that break conventional boundaries
- Photography treated as material, cropped and layered

## Design Tokens

```json
{
  "meta": {
    "style": "brody",
    "version": "1.0.0",
    "generated": "2026-03-20"
  },
  "color": {
    "primary": { "value": "#FF3D00", "usage": "Electric orange — accent, CTAs, emphasis" },
    "secondary": { "value": "#1A1A1A", "usage": "Near-black — primary surfaces, text backgrounds" },
    "surface": { "value": "#0D0D0D", "usage": "Dark backgrounds, page base" },
    "surface-light": { "value": "#F5F5F5", "usage": "Light mode alternative surfaces" },
    "muted": { "value": "#2A2A2A", "usage": "Secondary surfaces, borders, dividers" },
    "accent": { "value": "#00E5FF", "usage": "Cyan highlight — links, focus states, secondary accent" },
    "text-primary": { "value": "#FFFFFF", "usage": "Primary text on dark backgrounds" },
    "text-secondary": { "value": "#999999", "usage": "Supporting text, captions, metadata" },
    "text-muted": { "value": "#666666", "usage": "Tertiary text, placeholders" },
    "success": { "value": "#00E676", "usage": "Success states, confirmations" },
    "warning": { "value": "#FFD600", "usage": "Warning states" },
    "error": { "value": "#FF1744", "usage": "Error states, destructive actions" }
  },
  "typography": {
    "family": {
      "heading": "Druk Wide, Anton, Impact, sans-serif",
      "body": "Inter, IBM Plex Sans, sans-serif",
      "mono": "JetBrains Mono, Fira Code, monospace",
      "display": "Anton, Impact, sans-serif"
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
      "display": "6rem"
    },
    "weight": {
      "regular": 400,
      "bold": 700,
      "black": 900
    },
    "letterSpacing": {
      "tight": "-0.02em",
      "normal": "0",
      "wide": "0.05em",
      "wider": "0.1em",
      "widest": "0.2em"
    }
  },
  "spacing": {
    "unit": "4px",
    "scale": [0, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96]
  },
  "radius": {
    "none": "0",
    "sm": "2px"
  },
  "shadow": {
    "sm": "0 2px 8px rgba(255,61,0,0.15)",
    "md": "0 4px 16px rgba(255,61,0,0.2)",
    "lg": "0 8px 32px rgba(0,229,255,0.1)",
    "dark": "0 4px 24px rgba(0,0,0,0.5)"
  },
  "motion": {
    "duration": {
      "fast": "100ms",
      "normal": "250ms",
      "slow": "600ms"
    },
    "easing": {
      "default": "cubic-bezier(0.16, 1, 0.3, 1)",
      "dramatic": "cubic-bezier(0.7, 0, 0.3, 1)"
    }
  }
}
```

## Tailwind Configuration

```javascript
// tailwind.config.js extension for Brody style
module.exports = {
  theme: {
    extend: {
      colors: {
        brody: {
          primary: '#FF3D00',
          secondary: '#1A1A1A',
          surface: '#0D0D0D',
          'surface-light': '#F5F5F5',
          muted: '#2A2A2A',
          accent: '#00E5FF',
          'text-primary': '#FFFFFF',
          'text-secondary': '#999999',
          'text-muted': '#666666',
          success: '#00E676',
          warning: '#FFD600',
          error: '#FF1744',
        },
      },
      fontFamily: {
        heading: ['Druk Wide', 'Anton', 'Impact', 'sans-serif'],
        body: ['Inter', 'IBM Plex Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Anton', 'Impact', 'sans-serif'],
      },
      fontSize: {
        display: ['6rem', { lineHeight: '1', letterSpacing: '-0.02em' }],
      },
      spacing: {
        '0.5': '2px',
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '16': '64px',
        '24': '96px',
      },
      borderRadius: {
        none: '0',
        sm: '2px',
      },
      boxShadow: {
        sm: '0 2px 8px rgba(255,61,0,0.15)',
        md: '0 4px 16px rgba(255,61,0,0.2)',
        lg: '0 8px 32px rgba(0,229,255,0.1)',
        dark: '0 4px 24px rgba(0,0,0,0.5)',
      },
      transitionDuration: {
        fast: '100ms',
        normal: '250ms',
        slow: '600ms',
      },
      transitionTimingFunction: {
        brody: 'cubic-bezier(0.16, 1, 0.3, 1)',
        dramatic: 'cubic-bezier(0.7, 0, 0.3, 1)',
      },
    },
  },
}
```

## Component Patterns

### Button

**Primary**
```
bg-[#FF3D00] text-white font-black uppercase tracking-widest
px-8 py-3 text-sm
hover:scale-[1.02] hover:shadow-md
focus:ring-2 focus:ring-[#00E5FF] focus:outline-none
active:scale-[0.98]
transition-all duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)]
```

**Secondary**
```
border-2 border-[#FF3D00] text-[#FF3D00] bg-transparent
font-bold uppercase tracking-widest px-8 py-3 text-sm
hover:bg-[#FF3D00] hover:text-white
focus:ring-2 focus:ring-[#00E5FF]
transition-all duration-[250ms]
```

**Ghost**
```
text-[#00E5FF] font-bold uppercase tracking-wider text-sm
hover:text-[#FF3D00] underline underline-offset-4
transition-colors duration-[250ms]
```

**States**: Default | Hover (scale + shadow or color shift) | Focus (cyan ring) | Active (scale down) | Disabled (opacity-40)

### Card

**Default**
```
bg-[#1A1A1A] border-l-4 border-[#FF3D00]
p-6 space-y-4
```
- Heading: `font-display text-2xl font-black text-white uppercase tracking-wide`
- Body: `text-[#999] text-sm leading-relaxed`
- No border-radius anywhere

**Interactive**
```
hover:border-l-[#00E5FF] hover:shadow-lg
transition-all duration-[250ms]
cursor-pointer
```

**Dark Variant**
```
bg-[#0D0D0D] border border-[#2A2A2A] border-l-4 border-l-[#FF3D00]
```

### Navigation

**Desktop Top Bar**
```
bg-[#0D0D0D] border-b border-[#2A2A2A]
flex items-center justify-between px-8 py-4
```
- Logo: `font-display text-xl font-black text-white uppercase tracking-wider`
- Links: `text-xs uppercase tracking-[0.15em] text-[#999] hover:text-[#FF3D00] transition-colors`
- Active: `text-[#FF3D00] underline underline-offset-8 decoration-2`

**Mobile Menu**
```
fixed inset-0 bg-[#0D0D0D] z-50
flex flex-col items-start justify-center px-8
```
- Links: `font-display text-4xl font-black text-white uppercase hover:text-[#FF3D00] mb-6`
- Close: `absolute top-6 right-6 text-[#FF3D00] text-2xl`

### Input

**Text Field**
```
bg-[#1A1A1A] border-b-2 border-[#2A2A2A]
text-white px-0 py-3 w-full text-sm
placeholder:text-[#666]
focus:border-[#00E5FF] focus:outline-none
transition-colors duration-[250ms]
```
- Label: `text-xs uppercase tracking-[0.15em] text-[#999] mb-2 block`
- Error: `border-[#FF1744]` + helper text in `text-[#FF1744] text-xs mt-1`

### Modal

**Container**
```
bg-[#1A1A1A] border border-[#2A2A2A]
w-full max-w-lg p-8
shadow-dark
```
- Header: `font-display text-2xl font-black text-white uppercase tracking-wide mb-6`
- Close: `text-[#FF3D00] hover:text-[#00E5FF] text-xl font-bold absolute top-6 right-6`
- Overlay: `fixed inset-0 bg-black/70 backdrop-blur-sm`
- Animation: `opacity fade-in 250ms + scale from 0.95`

## Responsive Breakpoints

| Breakpoint | Width | Columns | Gutter | Behavior |
|-----------|-------|---------|--------|----------|
| mobile | <640px | 4 | 12px | Stack vertically, reduce display type to 3xl, maintain dark energy, full-bleed images |
| tablet | 640-1024px | 8 | 16px | Asymmetric 2-column editorial layouts, display type at 4xl |
| desktop | 1024-1440px | 12 | 24px | Full editorial grid, maximum display type at 6rem, overlapping elements active |
| wide | >1440px | 12 | 32px | Fluid expansion, content fills viewport, immersive full-width sections |

### Responsive Rules
- Display typography scales dramatically between breakpoints
- Mobile: single-column but maintains asymmetric tension through alignment shifts
- Overlapping elements only activate at tablet and above
- Full-screen mobile menu replaces horizontal nav
- Image-as-texture backgrounds reduce opacity on mobile for readability

## Anti-Patterns

- **NO** pastel or light color palettes
- **NO** rounded, bubbly shapes (rounded-lg, rounded-full on containers)
- **NO** friendly/approachable typefaces (Comic Sans, Quicksand, Nunito)
- **NO** centered-everything layouts — use asymmetry
- **NO** stock photo aesthetics — photography should be editorial, cropped, textured
- **NO** excessive whitespace — embrace density and visual tension
- **NO** thin, delicate typography — go bold or go home
- **NO** corporate blue + gray palettes
- **NO** gentle, smooth animations — transitions should feel deliberate and snappy

## Use Cases

**Best For:**
- Music platforms and streaming services
- Cultural magazines and editorial publications
- Art galleries and exhibition spaces
- Nightlife and event promotion
- Creative agencies and design studios
- Independent media and zines
- Street culture and urban brands

**Avoid For:**
- Corporate enterprise software
- Healthcare and medical platforms
- Children's products and family apps
- Financial services and banking
- Government and institutional sites
- Accessibility-first products (dark palettes are harder for low vision)

## Cross-References

- `knowledge/design/STYLE_ROUTER.md` — Style selection logic
- `knowledge/design/style_fusion_engine_knowledge.md` — Fusion compatibility: Abloh (0.80), Scher (0.75), Hadid (0.70), Kawakubo (0.70)
- `knowledge/design/visual_psychology_knowledge.md` — Color and typography psychology
- `knowledge/system/validation_rules.md` — Quality validation checks
