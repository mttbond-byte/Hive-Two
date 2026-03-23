# Style: Hadid

> **Zaha Hadid** — Fluid architecture, parametric design, movement frozen in form

## Philosophy & Principles

"There are 360 degrees, so why stick to one?" Zaha Hadid rejected the right angle and embraced fluidity, dynamism, and the blurring of boundaries. Architecture should flow like liquid. Space is continuous, not segmented. The future is curved, layered, and luminous.

### Core Principles

1. **Fluidity** — Everything flows; reject rigid boxes and right angles
2. **Parametric Beauty** — Complex curves generated through systematic rules
3. **Dynamic Composition** — Nothing is static; every element suggests movement
4. **Luminous Depth** — Gradients, glow, and glass create ethereal depth
5. **Continuous Space** — Boundaries blur between elements, sections, and states

## Visual Characteristics

- Flowing, organic curves (no straight edges, no 90° corners)
- Gradient-heavy compositions (smooth color transitions = spatial flow)
- Dynamic, asymmetric layouts (nothing centered, everything in motion)
- Monochromatic base with metallic/iridescent accents
- Large-scale background shapes flowing across the viewport
- Dark themes with luminous glowing accents
- Glass-morphism, parallax, and layered depth effects

## Design Tokens

```json
{
  "meta": {
    "style": "hadid",
    "version": "1.0.0",
    "generated": "2026-03-20"
  },
  "color": {
    "primary": { "value": "#6366F1", "usage": "Indigo — ethereal primary, gradients" },
    "secondary": { "value": "#0F172A", "usage": "Deep dark — base surfaces" },
    "surface": { "value": "#0B1120", "usage": "Near-black blue — page backgrounds" },
    "surface-light": { "value": "#F8FAFC", "usage": "Light mode alternative" },
    "muted": { "value": "#1E293B", "usage": "Dark slate — secondary surfaces, cards" },
    "accent": { "value": "#22D3EE", "usage": "Cyan glow — highlights, focus states" },
    "highlight": { "value": "#A78BFA", "usage": "Soft violet — tertiary accent" },
    "text-primary": { "value": "#F8FAFC", "usage": "Primary text on dark" },
    "text-secondary": { "value": "#94A3B8", "usage": "Supporting text" },
    "gradient-start": { "value": "#6366F1", "usage": "Gradient from (indigo)" },
    "gradient-end": { "value": "#22D3EE", "usage": "Gradient to (cyan)" },
    "success": { "value": "#34D399", "usage": "Success — luminous green" },
    "error": { "value": "#F87171", "usage": "Error — soft red" }
  },
  "typography": {
    "family": {
      "heading": "Sora, Outfit, sans-serif",
      "body": "Inter, DM Sans, sans-serif",
      "mono": "JetBrains Mono, monospace"
    },
    "scale": {
      "xs": "0.75rem",
      "sm": "0.875rem",
      "base": "1rem",
      "lg": "1.25rem",
      "xl": "1.5rem",
      "2xl": "2rem",
      "3xl": "2.5rem",
      "4xl": "3.5rem",
      "display": "5rem"
    },
    "weight": {
      "light": 300,
      "regular": 400,
      "semibold": 600,
      "bold": 700
    }
  },
  "spacing": {
    "unit": "8px",
    "scale": [0, 4, 8, 16, 24, 32, 48, 64, 96, 128]
  },
  "radius": {
    "md": "12px",
    "lg": "20px",
    "xl": "28px",
    "2xl": "40px",
    "full": "9999px"
  },
  "shadow": {
    "sm": "0 2px 8px rgba(99,102,241,0.15)",
    "md": "0 4px 16px rgba(99,102,241,0.2)",
    "lg": "0 8px 32px rgba(99,102,241,0.25)",
    "glow": "0 0 40px rgba(34,211,238,0.3)",
    "glow-primary": "0 0 60px rgba(99,102,241,0.4)"
  },
  "motion": {
    "duration": {
      "fast": "200ms",
      "normal": "400ms",
      "slow": "800ms",
      "flow": "1200ms"
    },
    "easing": {
      "default": "cubic-bezier(0.22, 1, 0.36, 1)",
      "spring": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      "flow": "cubic-bezier(0.16, 1, 0.3, 1)"
    }
  }
}
```

## Tailwind Configuration

```javascript
// tailwind.config.js extension for Hadid style
module.exports = {
  theme: {
    extend: {
      colors: {
        hadid: {
          primary: '#6366F1',
          secondary: '#0F172A',
          surface: '#0B1120',
          'surface-light': '#F8FAFC',
          muted: '#1E293B',
          accent: '#22D3EE',
          highlight: '#A78BFA',
          'text-primary': '#F8FAFC',
          'text-secondary': '#94A3B8',
          success: '#34D399',
          error: '#F87171',
        },
      },
      fontFamily: {
        heading: ['Sora', 'Outfit', 'sans-serif'],
        body: ['Inter', 'DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        md: '12px',
        lg: '20px',
        xl: '28px',
        '2xl': '40px',
      },
      boxShadow: {
        sm: '0 2px 8px rgba(99,102,241,0.15)',
        md: '0 4px 16px rgba(99,102,241,0.2)',
        lg: '0 8px 32px rgba(99,102,241,0.25)',
        glow: '0 0 40px rgba(34,211,238,0.3)',
        'glow-primary': '0 0 60px rgba(99,102,241,0.4)',
      },
      transitionDuration: {
        fast: '200ms',
        normal: '400ms',
        slow: '800ms',
        flow: '1200ms',
      },
      transitionTimingFunction: {
        hadid: 'cubic-bezier(0.22, 1, 0.36, 1)',
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        flow: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      backgroundImage: {
        'gradient-hadid': 'linear-gradient(135deg, #6366F1, #22D3EE)',
        'gradient-dark': 'linear-gradient(180deg, #0B1120, #1E293B)',
      },
    },
  },
}
```

## Component Patterns

### Button

**Primary (Gradient)**
```
bg-gradient-to-r from-[#6366F1] to-[#22D3EE] text-white
font-medium rounded-full px-8 py-3
hover:shadow-lg hover:shadow-[#6366F1]/25 hover:-translate-y-[2px]
focus:ring-2 focus:ring-[#22D3EE]/50 focus:outline-none
active:scale-[0.97]
transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]
```

**Secondary (Glass)**
```
bg-transparent border border-[#6366F1]/40 text-white
rounded-full px-8 py-3 backdrop-blur-sm
hover:border-[#6366F1]/80 hover:bg-[#6366F1]/10
focus:ring-2 focus:ring-[#22D3EE]/50
transition-all duration-[400ms]
```

**Ghost**
```
text-[#22D3EE] font-medium
hover:text-[#A78BFA]
relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#22D3EE]
hover:after:w-full after:transition-all after:duration-[400ms]
```

### Card

**Glass Card**
```
bg-[#1E293B]/50 backdrop-blur-lg
rounded-2xl border border-white/10
p-8 space-y-4
hover:border-[#6366F1]/30 hover:shadow-glow
transition-all duration-[400ms]
```

**Gradient Accent Card**
```
bg-[#1E293B]/50 backdrop-blur-lg rounded-3xl
border border-white/10 p-8
relative overflow-hidden
```
- Gradient orb: `absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-[#6366F1]/20 to-[#22D3EE]/20 rounded-full blur-3xl`

### Navigation

**Floating Pill Nav**
```
fixed top-6 left-1/2 -translate-x-1/2 z-50
bg-[#0F172A]/80 backdrop-blur-xl rounded-full
px-8 py-3 flex items-center gap-6
border border-white/10
```
- Links: `text-sm text-[#94A3B8] hover:text-white transition-colors duration-[400ms]`
- Active: `bg-gradient-to-r from-[#6366F1]/20 to-[#22D3EE]/20 rounded-full px-4 py-1.5 text-white`
- Logo: `font-heading font-bold bg-gradient-to-r from-[#6366F1] to-[#22D3EE] bg-clip-text text-transparent`

### Input

**Dark Glass Input**
```
bg-[#1E293B]/50 border border-white/10 rounded-xl
p-4 text-white backdrop-blur-sm
placeholder:text-white/30
focus:border-[#6366F1]/60 focus:shadow-[0_0_16px_rgba(99,102,241,0.2)] focus:outline-none
transition-all duration-[400ms]
```
- Label: `text-sm font-light text-[#A78BFA] mb-2 block`

### Modal

**Container**
```
bg-[#0F172A]/95 backdrop-blur-2xl rounded-3xl
border border-white/10 shadow-2xl
max-w-lg p-10
```
- Background orb: `absolute -top-32 -right-32 w-64 h-64 bg-[#6366F1]/10 rounded-full blur-3xl`
- Animation: `scale-up from 0.9 + fade-in, duration 800ms, ease flow`
- Overlay: `fixed inset-0 bg-black/60 backdrop-blur-md`
- Close: `rounded-full p-2 hover:bg-white/10 text-[#94A3B8] hover:text-white`

## Responsive Breakpoints

| Breakpoint | Width | Columns | Gutter | Behavior |
|-----------|-------|---------|--------|----------|
| mobile | <640px | 4 | 16px | Reduce curve complexity, simplify gradients, maintain dark theme |
| tablet | 640-1024px | 8 | 24px | Flowing layouts begin, glass effects active, floating nav |
| desktop | 1024-1440px | 12 | 32px | Full parametric expression, gradient orbs, parallax layers |
| wide | >1440px | 12 | 48px | Fluid, immersive, background shapes scale with viewport |

### Responsive Rules
- Backdrop-blur reduces on mobile (performance)
- Gradient orbs simplify or disappear on mobile
- Floating pill nav collapses to bottom sheet on mobile
- Glass card borders become more visible on mobile (compensate for reduced blur)
- Maintain dark theme at all sizes — never flip to light automatically

## Anti-Patterns

- **NO** square/boxy layouts (0px border-radius on containers)
- **NO** flat design without depth or layering
- **NO** harsh, unblended colors without gradients
- **NO** static, rigid compositions (everything should suggest movement)
- **NO** bright white themes without dark adaptation
- **NO** sharp corners anywhere
- **NO** mundane grid layouts without flowing elements
- **NO** heavy borders or outlines (use glow/shadow instead)

## Use Cases

**Best For:**
- Architecture and interior design portfolios
- Luxury real estate platforms
- High-end automotive brands
- Cosmetics and beauty brands
- Technology showcase sites
- Metaverse and virtual reality interfaces
- Premium product landing pages

**Avoid For:**
- Budget-conscious brands
- Utilitarian tools and dashboards
- Text-heavy content sites
- Accessibility-first products (contrast challenges with glass effects)
- E-commerce with many small products

## Cross-References

- `knowledge/design/STYLE_ROUTER.md` — Style selection
- `knowledge/design/style_fusion_engine_knowledge.md` — Compatibility: Kawakubo (0.75), Brody (0.70), Abloh (0.65)
- `knowledge/system/validation_rules.md` — Quality checks
