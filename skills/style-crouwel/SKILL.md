# Style: Crouwel

> **Wim Crouwel** — The grid is everything. Digital before digital existed.

## Philosophy & Principles

"Design should not dominate things, should not dominate people. It should help people." Wim Crouwel believed the designer serves the system. Grids are not constraints — they are liberation through structure. He designed the "New Alphabet" in 1967, constructed entirely from horizontal and vertical strokes. Embrace the pixel, the grid, the module.

### Core Principles

1. **System Above Self** — The designer serves the information, not their ego
2. **Grid as Liberation** — Structure enables clarity, not restriction
3. **Constructed Form** — Everything is built from modular components
4. **Functional Precision** — Every pixel has purpose; nothing is decorative
5. **Technical Typography** — Type is constructed, not drawn

## Visual Characteristics

- Strict modular grid (everything aligns to visible or invisible grid)
- Constructed/pixelated typography influence (New Alphabet references)
- Limited, purposeful color palette (1-2 colors + black/white)
- Extreme systematic consistency across all elements
- Dense, efficient information display
- Monospace and grid-based typefaces throughout
- Small caps, tabular figures, technical typography features
- Dutch modernism: clean, functional, unadorned

## Design Tokens

```json
{
  "meta": {
    "style": "crouwel",
    "version": "1.0.0",
    "generated": "2026-03-20"
  },
  "color": {
    "primary": { "value": "#0055FF", "usage": "System blue — primary actions, links, active states" },
    "secondary": { "value": "#000000", "usage": "Primary text, structural elements" },
    "surface": { "value": "#FFFFFF", "usage": "Page backgrounds" },
    "surface-dark": { "value": "#111111", "usage": "Dark mode surfaces" },
    "muted": { "value": "#F2F2F2", "usage": "Subtle backgrounds, alternate rows" },
    "accent": { "value": "#FF4400", "usage": "Signal red — alerts, critical emphasis" },
    "grid": { "value": "#E0E0E0", "usage": "Grid lines, borders, dividers" },
    "text-primary": { "value": "#000000", "usage": "Primary text" },
    "text-secondary": { "value": "#666666", "usage": "Supporting text, metadata" }
  },
  "typography": {
    "family": {
      "heading": "Space Grotesk, JetBrains Mono, sans-serif",
      "body": "Inter, IBM Plex Sans, sans-serif",
      "mono": "JetBrains Mono, Space Mono, monospace",
      "display": "Space Grotesk, sans-serif"
    },
    "scale": {
      "xs": "0.6875rem",
      "sm": "0.8125rem",
      "base": "0.9375rem",
      "lg": "1.125rem",
      "xl": "1.375rem",
      "2xl": "1.75rem",
      "3xl": "2.25rem",
      "display": "4rem"
    },
    "weight": {
      "regular": 400,
      "medium": 500,
      "bold": 700
    },
    "features": "font-variant-numeric: tabular-nums; font-feature-settings: 'smcp', 'tnum';"
  },
  "spacing": {
    "unit": "4px",
    "scale": [0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96]
  },
  "radius": {
    "none": "0"
  },
  "shadow": {
    "sm": "0 1px 2px rgba(0,0,0,0.05)",
    "md": "0 2px 4px rgba(0,0,0,0.08)"
  },
  "motion": {
    "duration": {
      "fast": "100ms",
      "normal": "200ms"
    },
    "easing": {
      "default": "cubic-bezier(0.4, 0, 0.2, 1)"
    }
  }
}
```

## Tailwind Configuration

```javascript
// tailwind.config.js extension for Crouwel style
module.exports = {
  theme: {
    extend: {
      colors: {
        crouwel: {
          primary: '#0055FF',
          secondary: '#000000',
          surface: '#FFFFFF',
          'surface-dark': '#111111',
          muted: '#F2F2F2',
          accent: '#FF4400',
          grid: '#E0E0E0',
          'text-primary': '#000000',
          'text-secondary': '#666666',
        },
      },
      fontFamily: {
        heading: ['Space Grotesk', 'JetBrains Mono', 'sans-serif'],
        body: ['Inter', 'IBM Plex Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'Space Mono', 'monospace'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.6875rem', { lineHeight: '1.2' }],
        sm: ['0.8125rem', { lineHeight: '1.4' }],
        base: ['0.9375rem', { lineHeight: '1.5' }],
      },
      spacing: {
        '0.5': '2px',
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
      },
      borderRadius: {
        none: '0',
        DEFAULT: '0',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 2px 4px rgba(0,0,0,0.08)',
      },
      transitionDuration: {
        fast: '100ms',
        normal: '200ms',
      },
    },
  },
}
```

## Component Patterns

### Button

**Primary**
```
bg-[#0055FF] text-white
px-4 py-2 text-sm font-medium uppercase tracking-wider
hover:bg-black
focus:ring-1 focus:ring-[#0055FF] focus:ring-offset-1 focus:outline-none
active:opacity-90
transition-all duration-200
```
All buttons: 0 border-radius, compact sizing, uppercase tracking

**Secondary**
```
border border-black text-black bg-transparent
px-4 py-2 text-sm font-medium uppercase tracking-wider
hover:bg-black hover:text-white
transition-all duration-200
```

**Ghost**
```
text-[#0055FF] text-sm uppercase tracking-wider
hover:underline underline-offset-4
```

### Card

**Default**
```
border border-[#E0E0E0] p-4
```
- Header: `border-b border-[#E0E0E0] pb-2 mb-4 text-xs font-medium uppercase tracking-[0.15em] text-[#666]`
- Body: `text-sm leading-relaxed`
- No border-radius, no shadow, no decoration
- Data layout: use tables/grids with tabular-nums

**Dark Variant**
```
bg-[#111] border border-[#333] text-white p-4
```

### Navigation

**Desktop**
```
border-b border-[#E0E0E0]
flex items-center justify-between px-6 py-3
```
- Logo: `font-mono text-sm font-bold uppercase tracking-[0.2em]`
- Links: `text-xs font-medium uppercase tracking-[0.15em] text-[#666] hover:text-black transition-colors`
- Active: `border-b-2 border-[#0055FF] text-[#0055FF] pb-[10px]`
- Utility nav: `flex items-center gap-4 text-xs font-mono`

**Mobile**
```
fixed inset-y-0 left-0 w-64 bg-white border-r border-[#E0E0E0] z-50 p-6
```
- Items: `font-mono text-sm py-2 border-b border-[#E0E0E0]`
- Numbered: `text-[#666] mr-4` (01, 02, 03)

### Input

**Text Field**
```
border border-[#E0E0E0] bg-white
p-2 text-sm font-mono w-full
focus:border-[#0055FF] focus:ring-1 focus:ring-[#0055FF] focus:outline-none
transition-colors duration-200
```
- Label: `text-xs font-medium uppercase tracking-[0.15em] text-[#666] mb-1 block`
- All inputs: 0 border-radius, monospace values where appropriate

### Modal

**Container**
```
border border-[#E0E0E0] shadow-md bg-white
max-w-md p-6
```
- Header: `text-xs font-medium uppercase tracking-[0.15em] border-b border-[#E0E0E0] pb-3 mb-4`
- Close: text button `"CLOSE"` in uppercase, not × icon
- Animation: `opacity fade-in 200ms` — no slide, no scale, just fade
- Overlay: `fixed inset-0 bg-black/20`

## Responsive Breakpoints

| Breakpoint | Width | Columns | Gutter | Behavior |
|-----------|-------|---------|--------|----------|
| mobile | <640px | 4 | 8px | Maintain grid integrity, stack to single column, keep monospace |
| tablet | 640-1024px | 8 | 12px | Two-column data layouts, tabular displays |
| desktop | 1024-1440px | 12 | 16px | Full grid expression, dense information layouts |
| wide | >1440px | 16 | 20px | Extended grid for data-heavy applications, max-width optional |

### Responsive Rules
- Grid integrity maintained at ALL sizes — no breaking alignment
- Type remains compact and functional — never gets "hero" sized on mobile
- Borders and grid lines stay visible (unlike styles that hide them on mobile)
- Data tables can scroll horizontally on mobile (prefer this over stacking)
- 4px base unit maintained — spacing is always on-grid

## Anti-Patterns

- **NO** rounded corners on anything (0px everywhere)
- **NO** flowing, organic shapes
- **NO** decorative elements (icons as decoration, ornamental dividers)
- **NO** serif typefaces
- **NO** center-aligned text (left-align everything)
- **NO** breaking the grid for "artistic" effect
- **NO** large, expressive display typography without grid rationale
- **NO** playful or whimsical interactions (bouncy, springy animations)
- **NO** gradients or color blending
- **NO** hand-drawn or script elements

## Use Cases

**Best For:**
- Developer tools and IDEs
- Data dashboards and analytics platforms
- Technical documentation
- Museum and archive catalog systems
- Design system documentation itself
- Database management interfaces
- API documentation

**Avoid For:**
- Children's products and educational apps
- Organic, natural, or wellness brands
- Fashion and luxury
- Social media and community platforms
- Entertainment and gaming

## Cross-References

- `knowledge/design/STYLE_ROUTER.md` — Style selection
- `knowledge/design/style_fusion_engine_knowledge.md` — High compatibility: Vignelli (0.95), Munari (0.85), Hara (0.80)
- `knowledge/system/validation_rules.md` — Quality checks
