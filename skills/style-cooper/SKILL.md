# Style: Cooper

> **Muriel Cooper** — Warm rationalism, information landscapes, depth in digital space

## Philosophy & Principles

Muriel Cooper pioneered digital design at MIT Media Lab, envisioning information as spatial, layered, and navigable. Design is a dynamic process, not a static artifact. The computer is a design medium, not just a production tool. Her work bridges systematic thinking with human warmth.

### Core Principles

1. **Warm Rationalism** — Systematic grids infused with humanity and approachability
2. **Information as Landscape** — Data and content exist in navigable spatial dimensions
3. **Layered Depth** — Z-axis composition with overlapping panels and depth cues
4. **Dynamic Typography** — Type that responds to and reflects content
5. **Comfortable Generosity** — Everything breathes with generous, welcoming spacing

## Visual Characteristics

- Warm, approachable color palettes with surprising depth
- Layered/z-depth compositions (overlapping panels, soft shadows)
- Soft geometric forms (rounded but not bubbly)
- Systematic grids that feel warm, not cold
- Dynamic, responsive typography
- Generous, comfortable spacing throughout
- Information as landscape — spatial metaphors for data

## Design Tokens

```json
{
  "meta": {
    "style": "cooper",
    "version": "1.0.0",
    "generated": "2026-03-20"
  },
  "color": {
    "primary": { "value": "#2563EB", "usage": "Warm blue — CTAs, active elements, links" },
    "secondary": { "value": "#1E293B", "usage": "Warm dark — headings, emphasis" },
    "surface": { "value": "#FAFAF9", "usage": "Warm white — page backgrounds" },
    "surface-alt": { "value": "#F5F5F4", "usage": "Alternate section backgrounds" },
    "muted": { "value": "#E7E5E4", "usage": "Borders, dividers, subtle backgrounds" },
    "accent": { "value": "#F59E0B", "usage": "Amber — highlights, badges, attention" },
    "text-primary": { "value": "#1E293B", "usage": "Headings, primary body text" },
    "text-secondary": { "value": "#64748B", "usage": "Supporting text, captions" },
    "success": { "value": "#16A34A", "usage": "Success states, confirmations" },
    "warning": { "value": "#F59E0B", "usage": "Warning states, caution" },
    "error": { "value": "#DC2626", "usage": "Error states, destructive actions" },
    "info": { "value": "#2563EB", "usage": "Informational states" }
  },
  "typography": {
    "family": {
      "heading": "DM Sans, Outfit, sans-serif",
      "body": "Inter, Source Sans Pro, sans-serif",
      "mono": "IBM Plex Mono, monospace"
    },
    "scale": {
      "xs": "0.75rem",
      "sm": "0.875rem",
      "base": "1rem",
      "lg": "1.125rem",
      "xl": "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
      "display": "4rem"
    },
    "weight": {
      "regular": 400,
      "medium": 500,
      "semibold": 600,
      "bold": 700
    },
    "lineHeight": {
      "tight": 1.1,
      "snug": 1.25,
      "normal": 1.5,
      "relaxed": 1.625
    }
  },
  "spacing": {
    "unit": "8px",
    "scale": [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96]
  },
  "radius": {
    "sm": "6px",
    "md": "8px",
    "lg": "12px",
    "xl": "16px",
    "2xl": "20px",
    "full": "9999px"
  },
  "shadow": {
    "sm": "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
    "md": "0 4px 8px rgba(30,41,59,0.08)",
    "lg": "0 12px 24px rgba(30,41,59,0.12)",
    "xl": "0 20px 40px rgba(30,41,59,0.16)"
  },
  "motion": {
    "duration": {
      "fast": "150ms",
      "normal": "300ms",
      "slow": "500ms"
    },
    "easing": {
      "default": "cubic-bezier(0.4, 0, 0.2, 1)",
      "bounce": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      "smooth": "cubic-bezier(0.25, 0.1, 0.25, 1)"
    }
  }
}
```

## Tailwind Configuration

```javascript
// tailwind.config.js extension for Cooper style
module.exports = {
  theme: {
    extend: {
      colors: {
        cooper: {
          primary: '#2563EB',
          secondary: '#1E293B',
          surface: '#FAFAF9',
          'surface-alt': '#F5F5F4',
          muted: '#E7E5E4',
          accent: '#F59E0B',
          'text-primary': '#1E293B',
          'text-secondary': '#64748B',
          success: '#16A34A',
          warning: '#F59E0B',
          error: '#DC2626',
          info: '#2563EB',
        },
      },
      fontFamily: {
        heading: ['DM Sans', 'Outfit', 'sans-serif'],
        body: ['Inter', 'Source Sans Pro', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '8px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '20px',
      },
      boxShadow: {
        sm: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        md: '0 4px 8px rgba(30,41,59,0.08)',
        lg: '0 12px 24px rgba(30,41,59,0.12)',
        xl: '0 20px 40px rgba(30,41,59,0.16)',
      },
      transitionDuration: {
        fast: '150ms',
        normal: '300ms',
        slow: '500ms',
      },
      transitionTimingFunction: {
        cooper: 'cubic-bezier(0.4, 0, 0.2, 1)',
        bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
}
```

## Component Patterns

### Button

**Primary**
```
bg-[#2563EB] text-white font-medium
rounded-lg px-5 py-2.5
hover:shadow-md hover:-translate-y-[1px]
focus:ring-2 focus:ring-[#2563EB]/50 focus:ring-offset-2 focus:outline-none
active:scale-[0.98]
transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]
```

**Secondary**
```
border border-[#2563EB] text-[#2563EB] bg-transparent
font-medium rounded-lg px-5 py-2.5
hover:bg-[#2563EB]/5 hover:shadow-sm
focus:ring-2 focus:ring-[#2563EB]/50 focus:ring-offset-2
transition-all duration-300
```

**Ghost**
```
text-[#2563EB] font-medium underline underline-offset-4 decoration-[#2563EB]/30
hover:decoration-[#2563EB] hover:text-[#1E293B]
transition-all duration-300
```

**Destructive**
```
bg-[#DC2626] text-white font-medium rounded-lg px-5 py-2.5
hover:bg-[#B91C1C] hover:shadow-md
```

### Card

**Default**
```
bg-white rounded-xl shadow-sm border border-[#E7E5E4]
p-6 space-y-4
hover:shadow-md hover:-translate-y-[1px]
transition-all duration-300
```

**Interactive**
```
bg-white rounded-xl shadow-sm border border-[#E7E5E4]
p-6 cursor-pointer
hover:shadow-md hover:-translate-y-[2px] hover:border-[#2563EB]/20
active:scale-[0.99]
transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]
```

**Layered Stack** — Multiple cards overlapping with offset:
```
relative
[card-1]: relative z-30
[card-2]: absolute top-2 left-2 z-20 opacity-80
[card-3]: absolute top-4 left-4 z-10 opacity-60
```

### Navigation

**Desktop Top Bar**
```
bg-[#FAFAF9] border-b border-[#E7E5E4]
flex items-center justify-between px-8 py-4
```
- Logo: `font-heading text-xl font-bold text-[#1E293B]`
- Links: `text-sm font-medium text-[#64748B] hover:text-[#1E293B] transition-colors`
- Active: `bg-[#2563EB]/10 text-[#2563EB] rounded-full px-4 py-2 font-medium`
- Search: `bg-[#F5F5F4] rounded-full px-4 py-2 text-sm border border-[#E7E5E4] focus:ring-2 focus:ring-[#2563EB]/30`

**Sidebar**
```
bg-white border-r border-[#E7E5E4] w-64 p-4
```
- Section label: `text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-2 px-3`
- Item: `flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#64748B] hover:bg-[#F5F5F4] hover:text-[#1E293B]`
- Active item: `bg-[#2563EB]/10 text-[#2563EB] font-medium`

### Input

**Text Field**
```
w-full rounded-lg border border-[#E7E5E4] bg-white
px-3 py-3 text-sm text-[#1E293B]
placeholder:text-[#64748B]/50
focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] focus:outline-none
transition-all duration-150
```
- Label: `block text-sm font-medium text-[#1E293B] mb-1.5`
- Helper: `text-sm text-[#64748B] mt-1.5`
- Error: `border-[#DC2626] focus:ring-[#DC2626]/30` + `text-sm text-[#DC2626] mt-1.5`

### Modal

**Container**
```
bg-white rounded-2xl shadow-xl
w-full max-w-lg p-8
animate-in slide-in-from-bottom-4 duration-300
```
- Header: `text-xl font-bold text-[#1E293B] mb-2`
- Description: `text-sm text-[#64748B] mb-6`
- Footer: `flex justify-end gap-3 mt-8`
- Close: `text-[#64748B] hover:text-[#1E293B] rounded-lg p-2 hover:bg-[#F5F5F4]`
- Overlay: `fixed inset-0 bg-black/40 backdrop-blur-sm`

## Responsive Breakpoints

| Breakpoint | Width | Columns | Gutter | Behavior |
|-----------|-------|---------|--------|----------|
| mobile | <640px | 4 | 16px | Comfortable full-width, larger touch targets (min 44px), bottom nav |
| tablet | 640-1024px | 8 | 24px | Two-column layouts, sidebar collapses to overlay |
| desktop | 1024-1440px | 12 | 32px | Full grid with sidebar, comfortable information density |
| wide | >1440px | 12 | 40px | max-w-[1280px] mx-auto, content stays centered and comfortable |

### Responsive Rules
- Spacing remains generous at all breakpoints — never compress to cramped
- Border radius stays consistent (no sharp corners on mobile)
- Shadows reduce slightly on mobile (sm instead of md) for performance
- Cards stack single-column on mobile with full-width
- Navigation switches to bottom tab bar on mobile

## Anti-Patterns

- **NO** harsh, cold color palettes (pure black backgrounds, neon accents)
- **NO** sharp 0px corners on interactive elements
- **NO** aggressive neon or saturated accent colors
- **NO** brutalist or industrial layouts
- **NO** dense, cramped spacing — everything should breathe
- **NO** mechanical, robotic interactions — transitions should feel organic
- **NO** dark-mode-only designs without warm alternatives
- **NO** heavy uppercase tracking throughout (use sparingly)

## Use Cases

**Best For:**
- Consumer web applications and SaaS products
- Education platforms and learning tools
- Productivity and collaboration tools
- Social platforms and community apps
- Family and children's products
- Health and wellness apps
- Note-taking and knowledge management

**Avoid For:**
- High-fashion luxury brands
- Avant-garde art and experimental design
- Dark/industrial aesthetics (gaming, nightlife)
- Brutalist or deconstructed design needs

## Cross-References

- `knowledge/design/STYLE_ROUTER.md` — Style selection logic
- `knowledge/design/style_fusion_engine_knowledge.md` — Fusion compatibility: Munari (0.80), Vignelli (0.75), Hara (0.70)
- `knowledge/design/visual_psychology_knowledge.md` — Color warmth and trust psychology
- `knowledge/system/validation_rules.md` — Quality validation checks
