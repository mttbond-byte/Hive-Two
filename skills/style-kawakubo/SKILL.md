# Style: Kawakubo

> **Rei Kawakubo** — Anti-design, the beauty of the incomplete, the in-between

## Philosophy & Principles

"I work into the unknown." Rei Kawakubo challenges every assumption about design. If it looks designed, question it. The Comme des Garçons approach: deliberate imperfection, asymmetry as principle, the space between things matters more than the things themselves. Create discomfort to provoke thought. Design as disruption, not decoration.

### Core Principles

1. **Challenge Everything** — Every convention is a candidate for disruption
2. **Asymmetry as Truth** — Symmetry is a lie; imbalance reveals authenticity
3. **Deliberate Discomfort** — Great design should provoke, not merely please
4. **The In-Between** — What's absent is more important than what's present
5. **Anti-Decoration** — If it's decorative, remove it

## Visual Characteristics

- Radical asymmetry (nothing centered, nothing balanced in obvious ways)
- Monochrome dominance (black, white, occasional CDG red #CC0000)
- Deliberately "broken" layouts (overlapping, off-grid, cropped elements)
- Typography that challenges readability (extreme sizes, unexpected placements)
- Aggressive negative space (large empty areas next to dense content)
- Raw, unfinished aesthetic (visible edges, exposed construction)
- Conceptual rather than decorative (every element has intellectual purpose)

## Design Tokens

```json
{
  "meta": {
    "style": "kawakubo",
    "version": "1.0.0",
    "generated": "2026-03-20"
  },
  "color": {
    "primary": { "value": "#000000", "usage": "Pure black — primary element, text, surfaces" },
    "secondary": { "value": "#FFFFFF", "usage": "Pure white — contrast, backgrounds" },
    "surface": { "value": "#FFFFFF", "usage": "Default page background" },
    "muted": { "value": "#F5F5F5", "usage": "Subtle background fill" },
    "accent": { "value": "#CC0000", "usage": "CDG red — rare, intentional, powerful" },
    "gray-dark": { "value": "#1A1A1A", "usage": "Near-black surfaces" },
    "gray-mid": { "value": "#808080", "usage": "Mid-tone text, borders" },
    "gray-light": { "value": "#CCCCCC", "usage": "Light gray — secondary borders, placeholders" },
    "text-primary": { "value": "#000000", "usage": "All primary text" },
    "text-secondary": { "value": "#808080", "usage": "Secondary, supporting text" }
  },
  "typography": {
    "family": {
      "heading": "Neue Haas Grotesk, Helvetica Neue, Arial, sans-serif",
      "body": "Helvetica Neue, Inter, sans-serif",
      "mono": "Courier New, IBM Plex Mono, monospace",
      "display": "Helvetica Neue, Arial, sans-serif"
    },
    "scale": {
      "xs": "0.625rem",
      "sm": "0.75rem",
      "base": "1rem",
      "lg": "1.5rem",
      "xl": "2.5rem",
      "2xl": "4rem",
      "display": "8rem"
    },
    "weight": {
      "thin": 100,
      "regular": 400,
      "black": 900
    }
  },
  "spacing": {
    "unit": "8px",
    "scale": [0, 2, 8, 16, 32, 64, 128, 256],
    "note": "Gaps in scale are intentional — skip middle values for tension"
  },
  "radius": {
    "none": "0"
  },
  "shadow": {
    "subtle": "0 0 0 1px rgba(0,0,0,0.1)"
  },
  "motion": {
    "duration": {
      "default": "300ms",
      "slow": "800ms"
    },
    "easing": {
      "default": "cubic-bezier(0.45, 0, 0.55, 1)"
    }
  }
}
```

## Tailwind Configuration

```javascript
// tailwind.config.js extension for Kawakubo style
module.exports = {
  theme: {
    extend: {
      colors: {
        kawakubo: {
          primary: '#000000',
          secondary: '#FFFFFF',
          surface: '#FFFFFF',
          muted: '#F5F5F5',
          accent: '#CC0000',
          'gray-dark': '#1A1A1A',
          'gray-mid': '#808080',
          'gray-light': '#CCCCCC',
        },
      },
      fontFamily: {
        heading: ['Neue Haas Grotesk', 'Helvetica Neue', 'Arial', 'sans-serif'],
        body: ['Helvetica Neue', 'Inter', 'sans-serif'],
        mono: ['Courier New', 'IBM Plex Mono', 'monospace'],
        display: ['Helvetica Neue', 'Arial', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.625rem', { lineHeight: '1.2' }],
        display: ['8rem', { lineHeight: '0.85', letterSpacing: '-0.03em' }],
      },
      spacing: {
        '0.5': '2px',
        '2': '8px',
        '4': '16px',
        '8': '32px',
        '16': '64px',
        '32': '128px',
        '64': '256px',
      },
      borderRadius: {
        none: '0',
        DEFAULT: '0',
      },
      boxShadow: {
        subtle: '0 0 0 1px rgba(0,0,0,0.1)',
      },
      transitionDuration: {
        DEFAULT: '300ms',
        slow: '800ms',
      },
      transitionTimingFunction: {
        kawakubo: 'cubic-bezier(0.45, 0, 0.55, 1)',
      },
    },
  },
}
```

## Component Patterns

### Button

**Primary** — Inverts expectations: tiny text, generous padding
```
bg-black text-white
px-12 py-4 text-xs uppercase tracking-[0.3em]
hover:bg-white hover:text-black
focus:outline-1 focus:outline-black focus:outline-offset-4
transition-colors duration-300
```

**Secondary**
```
border border-black text-black bg-transparent
px-12 py-4 text-xs uppercase tracking-[0.3em]
hover:bg-black hover:text-white
transition-colors duration-300
```

**Ghost** — No visible affordance
```
text-black text-xs uppercase tracking-[0.3em]
cursor-pointer
hover:text-[#CC0000]
```

**Key Rule**: NO hover animations (no scale, no shadow, no translate). Just color inversion. Resist the urge to "enhance."

### Card

**Invisible Container** — Content grouped by spacing alone
```
space-y-4
```
- No border, no background, no shadow
- Heading: `text-2xl font-thin text-black leading-tight`
- Body: `text-sm text-[#808080]`

**Bordered Asymmetric**
```
border border-black
pt-8 pr-8 pb-0 pl-0
```
- Intentionally asymmetric padding — some sides have no padding
- Hover: no visible change (resist)

### Navigation

**Minimal** — Challenges convention
```
fixed top-0 left-0 p-4 z-50
```
- Just a small cluster of text links in the corner
- Links: `text-xs text-[#808080] hover:text-black block mb-1`
- Active: no visual indicator — user knows from content

**Vertical Edge**
```
fixed top-0 left-0 h-full w-12
flex flex-col items-center justify-center
writing-mode: vertical-rl
```
- Text runs vertically along the left edge

**Mobile Full-Screen**
```
fixed inset-0 bg-black text-white z-50
flex flex-col items-start justify-center px-8
```
- Links: `text-4xl font-thin mb-8`
- Minimal items only

### Input

**Stark**
```
border-b border-black bg-transparent
py-4 text-base w-full
placeholder:text-[#CCCCCC]
focus:border-b-2 focus:outline-none
transition-all duration-300
```
- Label: positioned unexpectedly — `absolute -top-1 right-0 text-xs text-[#808080]` OR overlapping the input field
- Error: `text-[#CC0000] text-xs mt-2` — positioned asymmetrically

### Modal

**Full-Screen Takeover**
```
fixed inset-0 bg-white z-50
flex items-start justify-end p-16
```
- Content: off-center, pushed to one side
- Close: `text-xs uppercase tracking-[0.3em] absolute top-4 right-4 text-[#808080]`

**Tiny Modal with Massive Overlay**
```
fixed top-1/3 left-8 max-w-xs
p-0 pl-0 pr-16 pt-0 pb-8
bg-white
```
- Intentional asymmetric padding
- Overlay: `fixed inset-0 bg-black/90`
- Animation: `none` — appears instantly. Deliberate jarring.

## Responsive Breakpoints

| Breakpoint | Width | Columns | Gutter | Behavior |
|-----------|-------|---------|--------|----------|
| mobile | <640px | 2 | 8px | Extreme simplification, large empty areas, single element per screen |
| tablet | 640-1024px | 6 | 16px | Asymmetric 2-column, off-grid elements begin appearing |
| desktop | 1024-1440px | 12 | variable | Full conceptual expression, deliberate grid-breaking |
| wide | >1440px | 12 | variable | Content stays sparse, whitespace expands dramatically |

### Responsive Rules
- Asymmetry maintained at ALL sizes — never fall back to centered/symmetric
- Mobile can show even LESS (one item per screen, aggressive emptiness)
- Navigation remains challenging at all sizes (that's the point)
- Typography extremes (tiny xs and huge display) work at all sizes
- No "safety" fallbacks — don't add conventional UX patterns on mobile

## Anti-Patterns

- **NO** symmetry or centered layouts
- **NO** friendly, approachable aesthetics
- **NO** colorful palettes (monochrome only + rare red)
- **NO** rounded corners anywhere
- **NO** obvious CTAs with conventional styling
- **NO** conventional navigation patterns
- **NO** stock photography
- **NO** gradients
- **NO** drop shadows (except the 1px subtle border)
- **NO** smooth, comforting animations (bouncy, spring, ease-out)
- **NO** anything that feels "designed" in a conventional sense
- **NO** helpful empty states ("Nothing here yet! Get started...")

## Use Cases

**Best For:**
- Art galleries and exhibition spaces
- Experimental fashion brands
- Conceptual design projects
- Cultural institutions and avant-garde museums
- Artist portfolios
- Fashion editorials and lookbooks
- Experimental digital publications

**Avoid For:**
- Mass-market consumer products
- Accessibility-first applications
- Family and children's products
- Corporate enterprise software
- E-commerce platforms
- Healthcare and medical
- Financial services

## Cross-References

- `knowledge/design/STYLE_ROUTER.md` — Style selection
- `knowledge/design/style_fusion_engine_knowledge.md` — Compatibility: Abloh (0.85), Hadid (0.75), Brody (0.70). Low: Cooper (0.20), Vignelli (0.25)
- `knowledge/system/validation_rules.md` — Quality checks (note: this style deliberately challenges some conventional quality metrics)
