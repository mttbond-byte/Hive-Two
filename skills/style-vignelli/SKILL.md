# Style: Vignelli

> "If you can design one thing, you can design everything."
> — Massimo Vignelli

---

## Philosophy & Principles

Massimo Vignelli's design philosophy is rooted in the conviction that design is
a discipline of systems, not of decoration. Good design is the logical
resolution of a problem within a set of constraints. Every element must earn
its place. Nothing exists for ornamentation; everything serves structure,
hierarchy, and communication.

### Core Tenets

1. **Reduction to Essentials** — Strip away everything that does not directly
   serve the message. If it can be removed without loss of meaning, it must be
   removed. Design is not addition; design is subtraction.

2. **Systematic Thinking** — Design is not a series of one-off decisions. It is
   a system of rules applied consistently. The grid, the type scale, the color
   palette — these are not suggestions. They are the law.

3. **Helvetica Supremacy** — Typography is the foundation of visual
   communication. Helvetica (or its modern equivalent, Inter) is the workhorse.
   It is neutral, rational, and timeless. One typeface family is enough. Two is
   a luxury. Three is a mistake.

4. **The Grid Is the Backbone** — Every layout begins with a mathematical grid.
   The grid provides order, rhythm, and predictability. Deviations from the grid
   are not creative freedom — they are laziness.

5. **Limited Color** — Color is used sparingly and with purpose. A palette of
   three to five colors is sufficient for any project. Red for emphasis. Black
   for structure. White for space. Anything more demands justification.

6. **Typography Does the Work** — Hierarchy is achieved through size, weight,
   and spacing — never through decorative type treatments, drop shadows,
   gradients, or ornamental flourishes. Scale alone creates drama.

7. **Timelessness Over Trend** — A well-designed system should last decades.
   Trends are the enemy of good design. If a design decision cannot survive
   ten years, it is the wrong decision.

8. **Intellectual Elegance** — Design should be intellectually stimulating, not
   merely visually pleasing. The beauty of a Vignelli design comes from its
   logic, not its surface.

---

## Visual Characteristics

- Strict mathematical grid systems (4-column, 8-column, 12-column)
- Limited palette: red (#D40000), black (#000000), white (#FFFFFF)
- Helvetica Neue / Inter as the primary (and often only) typeface
- Strong hierarchy achieved through scale alone — not color, not decoration
- Generous structural whitespace used as an active design element
- Zero decorative elements: no gradients, no unnecessary shadows, no ornaments
- Clean, rational, corporate, modernist aesthetic
- Uppercase headings with wide letter-spacing for authority
- Bottom-border treatments instead of full-border boxes
- Asymmetric layouts anchored by the grid
- Photography (when used) is full-bleed, high-contrast, black and white
- Information density is managed through whitespace, not visual noise
- Alignment is sacred — every element snaps to the grid

---

## Design Tokens

The following token set defines the complete visual language for a Vignelli-style
implementation. All values are intentional and interconnected.

```json
{
  "meta": {
    "style": "vignelli",
    "version": "1.0.0",
    "description": "Modernist design tokens inspired by Massimo Vignelli's systematic approach"
  },
  "color": {
    "primary": {
      "value": "#D40000",
      "usage": "Brand accent, CTAs, emphasis, active states"
    },
    "secondary": {
      "value": "#000000",
      "usage": "Text, headings, structural elements, borders"
    },
    "surface": {
      "value": "#FFFFFF",
      "usage": "Primary backgrounds, cards, modals"
    },
    "surface-alt": {
      "value": "#F5F5F5",
      "usage": "Alternate section backgrounds, zebra striping"
    },
    "muted": {
      "value": "#E5E5E5",
      "usage": "Borders, dividers, inactive elements"
    },
    "accent": {
      "value": "#0047AB",
      "usage": "Rare blue accent for links and secondary interactive elements"
    },
    "text-primary": {
      "value": "#000000",
      "usage": "Headings, body text, primary content"
    },
    "text-secondary": {
      "value": "#555555",
      "usage": "Supporting text, captions, metadata"
    },
    "success": {
      "value": "#1B7F37",
      "usage": "Success states, confirmations, positive indicators"
    },
    "warning": {
      "value": "#C27800",
      "usage": "Warning states, caution indicators"
    },
    "error": {
      "value": "#D40000",
      "usage": "Error states — intentionally matches primary for visual unity"
    }
  },
  "typography": {
    "family": {
      "heading": "Helvetica Neue, Inter, sans-serif",
      "body": "Helvetica Neue, Inter, sans-serif",
      "mono": "SF Mono, IBM Plex Mono, monospace"
    },
    "scale": {
      "xs": "0.75rem",
      "sm": "0.875rem",
      "base": "1rem",
      "lg": "1.25rem",
      "xl": "1.5rem",
      "2xl": "2rem",
      "3xl": "3rem",
      "4xl": "4rem",
      "display": "4.5rem"
    },
    "weight": {
      "regular": 400,
      "medium": 500,
      "bold": 700
    },
    "lineHeight": {
      "tight": 1.1,
      "snug": 1.25,
      "normal": 1.5,
      "relaxed": 1.75
    },
    "letterSpacing": {
      "tight": "-0.02em",
      "normal": "0",
      "wide": "0.05em",
      "wider": "0.1em"
    }
  },
  "spacing": {
    "unit": "8px",
    "scale": [0, 4, 8, 16, 24, 32, 48, 64, 96, 128]
  },
  "radius": {
    "none": "0",
    "sm": "2px",
    "md": "4px"
  },
  "shadow": {
    "sm": "0 1px 2px rgba(0,0,0,0.05)",
    "md": "0 4px 6px rgba(0,0,0,0.07)"
  },
  "motion": {
    "duration": {
      "fast": "150ms",
      "normal": "300ms",
      "slow": "500ms"
    },
    "easing": {
      "default": "cubic-bezier(0.4, 0, 0.2, 1)",
      "in": "cubic-bezier(0.4, 0, 1, 1)",
      "out": "cubic-bezier(0, 0, 0.2, 1)"
    }
  },
  "grid": {
    "columns": {
      "mobile": 4,
      "tablet": 8,
      "desktop": 12,
      "wide": 12
    },
    "gutter": {
      "mobile": "16px",
      "tablet": "24px",
      "desktop": "32px",
      "wide": "48px"
    },
    "maxWidth": "1440px"
  }
}
```

---

## Tailwind Configuration

Map all design tokens into a Tailwind CSS configuration. This extend block
should be merged into the project's `tailwind.config.js`.

```js
// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {

      // -------------------------------------------------------
      // Colors
      // -------------------------------------------------------
      colors: {
        primary:        '#D40000',
        secondary:      '#000000',
        surface: {
          DEFAULT:      '#FFFFFF',
          alt:          '#F5F5F5',
        },
        muted:          '#E5E5E5',
        accent:         '#0047AB',
        text: {
          primary:      '#000000',
          secondary:    '#555555',
        },
        success:        '#1B7F37',
        warning:        '#C27800',
        error:          '#D40000',
      },

      // -------------------------------------------------------
      // Typography
      // -------------------------------------------------------
      fontFamily: {
        heading: ['Helvetica Neue', 'Inter', 'sans-serif'],
        body:    ['Helvetica Neue', 'Inter', 'sans-serif'],
        mono:    ['SF Mono', 'IBM Plex Mono', 'monospace'],
      },
      fontSize: {
        xs:      ['0.75rem',  { lineHeight: '1.5' }],
        sm:      ['0.875rem', { lineHeight: '1.5' }],
        base:    ['1rem',     { lineHeight: '1.5' }],
        lg:      ['1.25rem',  { lineHeight: '1.25' }],
        xl:      ['1.5rem',   { lineHeight: '1.25' }],
        '2xl':   ['2rem',     { lineHeight: '1.1' }],
        '3xl':   ['3rem',     { lineHeight: '1.1' }],
        '4xl':   ['4rem',     { lineHeight: '1.1' }],
        display: ['4.5rem',   { lineHeight: '1.05' }],
      },
      fontWeight: {
        regular: '400',
        medium:  '500',
        bold:    '700',
      },
      letterSpacing: {
        tighter: '-0.02em',
        normal:  '0',
        wide:    '0.05em',
        wider:   '0.1em',
      },

      // -------------------------------------------------------
      // Spacing (8px base unit)
      // -------------------------------------------------------
      spacing: {
        0:   '0',
        0.5: '4px',
        1:   '8px',
        2:   '16px',
        3:   '24px',
        4:   '32px',
        6:   '48px',
        8:   '64px',
        12:  '96px',
        16:  '128px',
      },

      // -------------------------------------------------------
      // Border Radius — intentionally minimal
      // -------------------------------------------------------
      borderRadius: {
        none:    '0',
        sm:      '2px',
        DEFAULT: '4px',
      },

      // -------------------------------------------------------
      // Box Shadow — restrained, functional only
      // -------------------------------------------------------
      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 4px 6px rgba(0,0,0,0.07)',
      },

      // -------------------------------------------------------
      // Transitions
      // -------------------------------------------------------
      transitionDuration: {
        fast:   '150ms',
        normal: '300ms',
        slow:   '500ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',
        in:      'cubic-bezier(0.4, 0, 1, 1)',
        out:     'cubic-bezier(0, 0, 0.2, 1)',
      },

      // -------------------------------------------------------
      // Grid & Layout
      // -------------------------------------------------------
      maxWidth: {
        container: '1440px',
      },
      screens: {
        mobile:  '640px',
        tablet:  '768px',
        desktop: '1024px',
        wide:    '1440px',
      },

    },
  },
};
```

---

## Component Patterns

All components follow the same principles: sharp geometry, typographic hierarchy,
no decoration. Every component below includes Tailwind utility classes.

---

### Button

Buttons are flat, authoritative, and unmistakable. No rounded corners.
Uppercase text with wide letter-spacing.

#### Primary Button

```html
<button class="
  bg-black text-white
  px-6 py-3
  text-sm font-bold uppercase tracking-wider
  border-2 border-black
  hover:bg-[#D40000] hover:border-[#D40000]
  focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2
  active:bg-[#A00000]
  disabled:bg-[#E5E5E5] disabled:border-[#E5E5E5] disabled:text-[#555555] disabled:cursor-not-allowed
  transition-colors duration-fast
">
  Label
</button>
```

#### Secondary Button

```html
<button class="
  bg-transparent text-black
  px-6 py-3
  text-sm font-bold uppercase tracking-wider
  border-2 border-black
  hover:bg-black hover:text-white
  focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2
  active:bg-[#333333] active:text-white
  disabled:border-[#E5E5E5] disabled:text-[#555555] disabled:cursor-not-allowed
  transition-colors duration-fast
">
  Label
</button>
```

#### Ghost Button

```html
<button class="
  bg-transparent text-black
  px-2 py-1
  text-sm font-medium underline underline-offset-4
  hover:text-[#D40000]
  focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2
  disabled:text-[#E5E5E5] disabled:no-underline disabled:cursor-not-allowed
  transition-colors duration-fast
">
  Label
</button>
```

#### Button States Summary

| State    | Primary                         | Secondary                       | Ghost                    |
|----------|--------------------------------|--------------------------------|--------------------------|
| Default  | bg-black text-white            | border-black text-black        | text-black underline     |
| Hover    | bg-[#D40000]                   | bg-black text-white            | text-[#D40000]           |
| Focus    | ring-2 ring-black ring-offset-2| ring-2 ring-black ring-offset-2| ring-2 ring-black        |
| Active   | bg-[#A00000]                   | bg-[#333333] text-white        | text-[#A00000]           |
| Disabled | bg-[#E5E5E5] text-[#555555]   | border-[#E5E5E5] text-[#555555]| text-[#E5E5E5]         |

---

### Card

Cards use a bottom-border treatment instead of full borders or rounded
containers. Content hierarchy is achieved through typography alone.

#### Standard Card

```html
<div class="
  bg-white
  border-b-2 border-black
  p-8
  transition-colors duration-normal
  hover:border-[#D40000]
">
  <p class="text-xs font-bold uppercase tracking-wider text-[#555555] mb-2">
    Category
  </p>
  <h3 class="text-2xl font-bold text-black mb-3">
    Card Heading
  </h3>
  <p class="text-base text-[#555555] leading-relaxed">
    Supporting body text sits here. Keep it concise and purposeful.
  </p>
</div>
```

#### Compact Card

```html
<div class="
  bg-white
  border-b border-[#E5E5E5]
  p-4
  transition-colors duration-normal
  hover:border-black
">
  <h4 class="text-lg font-bold text-black mb-1">Compact Heading</h4>
  <p class="text-sm text-[#555555]">Brief description.</p>
</div>
```

#### Card Grid Layout

```html
<div class="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-8">
  <!-- Repeat card components -->
</div>
```

---

### Navigation

The navigation bar is a horizontal strip with uppercase links. Active state is
indicated by a red bottom border — no background highlights, no pills.

#### Desktop Navigation

```html
<nav class="border-b-2 border-black">
  <div class="max-w-[1440px] mx-auto px-8 flex items-center justify-between h-16">
    <a href="/" class="text-lg font-bold uppercase tracking-wider text-black">
      Brand
    </a>
    <div class="flex items-center space-x-8">
      <a href="#" class="
        text-xs font-bold uppercase tracking-wider text-black
        border-b-2 border-[#D40000]
        pb-1
      ">Active</a>
      <a href="#" class="
        text-xs font-bold uppercase tracking-wider text-[#555555]
        border-b-2 border-transparent
        pb-1
        hover:text-black hover:border-black
        transition-colors duration-fast
      ">Link</a>
      <a href="#" class="
        text-xs font-bold uppercase tracking-wider text-[#555555]
        border-b-2 border-transparent
        pb-1
        hover:text-black hover:border-black
        transition-colors duration-fast
      ">Link</a>
    </div>
  </div>
</nav>
```

#### Mobile Navigation (Full-Screen Overlay)

```html
<div class="
  fixed inset-0 z-50
  bg-white
  flex flex-col items-start justify-center
  px-8
">
  <button class="absolute top-4 right-4 text-black text-2xl font-bold">
    &times;
  </button>
  <a href="#" class="text-4xl font-bold uppercase tracking-wide text-black mb-6">Home</a>
  <a href="#" class="text-4xl font-bold uppercase tracking-wide text-[#555555] mb-6 hover:text-[#D40000]">About</a>
  <a href="#" class="text-4xl font-bold uppercase tracking-wide text-[#555555] mb-6 hover:text-[#D40000]">Work</a>
  <a href="#" class="text-4xl font-bold uppercase tracking-wide text-[#555555] mb-6 hover:text-[#D40000]">Contact</a>
</div>
```

---

### Input

Form inputs use a bottom-border-only treatment. Labels are uppercase with wide
tracking, positioned above the input.

#### Text Input

```html
<div class="mb-6">
  <label class="
    block text-xs font-bold uppercase tracking-wider text-black mb-2
  ">
    Field Label
  </label>
  <input type="text" class="
    w-full
    border-0 border-b-2 border-[#E5E5E5]
    bg-transparent
    py-2 px-0
    text-base text-black
    placeholder:text-[#999999]
    focus:border-black focus:outline-none focus:ring-0
    transition-colors duration-fast
  " placeholder="Enter value" />
</div>
```

#### Input with Error

```html
<div class="mb-6">
  <label class="
    block text-xs font-bold uppercase tracking-wider text-black mb-2
  ">
    Field Label
  </label>
  <input type="text" class="
    w-full
    border-0 border-b-2 border-[#D40000]
    bg-transparent
    py-2 px-0
    text-base text-black
    focus:border-[#D40000] focus:outline-none focus:ring-0
  " />
  <p class="text-xs text-[#D40000] mt-1 font-medium">
    This field is required.
  </p>
</div>
```

#### Textarea

```html
<div class="mb-6">
  <label class="block text-xs font-bold uppercase tracking-wider text-black mb-2">
    Message
  </label>
  <textarea class="
    w-full
    border-0 border-b-2 border-[#E5E5E5]
    bg-transparent
    py-2 px-0
    text-base text-black
    resize-none
    focus:border-black focus:outline-none focus:ring-0
    transition-colors duration-fast
  " rows="4"></textarea>
</div>
```

---

### Modal

Modals are sharp-cornered containers with clear structural hierarchy.
The overlay is a semi-transparent black wash.

```html
<!-- Overlay -->
<div class="
  fixed inset-0 z-40
  bg-black/50
  flex items-center justify-center
  animate-fade-in
">
  <!-- Modal -->
  <div class="
    bg-white
    w-full max-w-lg
    shadow-md
  ">
    <!-- Header -->
    <div class="px-8 py-4 border-b-2 border-black flex items-center justify-between">
      <h2 class="text-lg font-bold uppercase tracking-wider text-black">
        Modal Title
      </h2>
      <button class="text-black text-xl font-bold hover:text-[#D40000] transition-colors">
        &times;
      </button>
    </div>
    <!-- Body -->
    <div class="px-8 py-6">
      <p class="text-base text-[#555555] leading-relaxed">
        Modal content goes here. Keep it focused and purposeful.
      </p>
    </div>
    <!-- Footer -->
    <div class="px-8 py-4 border-t border-[#E5E5E5] flex justify-end space-x-4">
      <button class="text-sm font-bold uppercase tracking-wider text-[#555555] hover:text-black transition-colors">
        Cancel
      </button>
      <button class="bg-black text-white px-6 py-2 text-sm font-bold uppercase tracking-wider hover:bg-[#D40000] transition-colors">
        Confirm
      </button>
    </div>
  </div>
</div>
```

#### Modal Animation (CSS)

```css
@keyframes fade-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}

.animate-fade-in {
  animation: fade-in 300ms cubic-bezier(0.4, 0, 0.2, 1) both;
}
```

---

### Table

Tables follow the grid. Minimal borders, clear typographic hierarchy.

```html
<table class="w-full text-left">
  <thead>
    <tr class="border-b-2 border-black">
      <th class="py-3 text-xs font-bold uppercase tracking-wider text-black">Name</th>
      <th class="py-3 text-xs font-bold uppercase tracking-wider text-black">Role</th>
      <th class="py-3 text-xs font-bold uppercase tracking-wider text-black">Status</th>
    </tr>
  </thead>
  <tbody>
    <tr class="border-b border-[#E5E5E5] hover:bg-[#F5F5F5] transition-colors">
      <td class="py-3 text-base text-black">Item</td>
      <td class="py-3 text-base text-[#555555]">Description</td>
      <td class="py-3 text-sm font-bold uppercase tracking-wider text-[#1B7F37]">Active</td>
    </tr>
  </tbody>
</table>
```

---

## Page Layout Templates

### Hero Section

```html
<section class="max-w-[1440px] mx-auto px-8 py-16 desktop:py-32">
  <div class="grid grid-cols-12 gap-8">
    <div class="col-span-12 desktop:col-span-8">
      <p class="text-xs font-bold uppercase tracking-wider text-[#D40000] mb-4">
        Tagline
      </p>
      <h1 class="text-4xl desktop:text-display font-bold text-black leading-tight mb-6">
        One Clear Statement
      </h1>
      <p class="text-lg text-[#555555] leading-relaxed max-w-2xl mb-8">
        Supporting paragraph that expands on the headline. Two sentences maximum.
      </p>
      <button class="bg-black text-white px-8 py-4 text-sm font-bold uppercase tracking-wider hover:bg-[#D40000] transition-colors">
        Call to Action
      </button>
    </div>
  </div>
</section>
```

---

## Responsive Breakpoints

The grid system is non-negotiable. Every breakpoint has a defined column count,
gutter width, and behavioral expectation.

| Breakpoint | Width        | Columns | Gutter | Behavior                                                           |
|------------|-------------|---------|--------|--------------------------------------------------------------------|
| mobile     | < 640px     | 4       | 16px   | Stack everything, full-width elements, reduce heading size by 1 step |
| tablet     | 640–1024px  | 8       | 24px   | Two-column layouts, maintain grid discipline                       |
| desktop    | 1024–1440px | 12      | 32px   | Full grid, maximum typographic scale                               |
| wide       | > 1440px    | 12      | 48px   | max-w-[1440px] mx-auto, content does not expand beyond             |

### Responsive Typography Scale

| Token   | Mobile  | Tablet  | Desktop | Wide    |
|---------|---------|---------|---------|---------|
| display | 2rem    | 3rem    | 4.5rem  | 4.5rem  |
| 4xl     | 2rem    | 3rem    | 4rem    | 4rem    |
| 3xl     | 1.5rem  | 2rem    | 3rem    | 3rem    |
| 2xl     | 1.25rem | 1.5rem  | 2rem    | 2rem    |
| xl      | 1.25rem | 1.25rem | 1.5rem  | 1.5rem  |
| lg      | 1rem    | 1.125rem| 1.25rem | 1.25rem |
| base    | 1rem    | 1rem    | 1rem    | 1rem    |

### Responsive Spacing

On mobile, all horizontal padding reduces to `px-4` (16px). On tablet, `px-6`
(24px). On desktop and above, `px-8` (32px). Vertical rhythm is maintained by
the spacing scale — never use arbitrary values.

---

## Anti-Patterns

These are violations of the Vignelli style. Any implementation exhibiting these
characteristics MUST be corrected.

| Anti-Pattern                        | Reason                                           |
|------------------------------------|--------------------------------------------------|
| Rounded corners > 4px              | Undermines structural rationality                |
| Decorative or script fonts          | Contradicts typographic discipline                |
| Gradients of any kind              | Decoration, not communication                    |
| Drop shadows for visual style      | Shadows are acceptable only for elevation cues    |
| Centered body text                 | Breaks the reading flow, weakens the grid         |
| More than 4–5 colors               | Visual noise, contradicts systematic palette      |
| Ornamental elements (dividers, icons as decoration) | Every element must serve function    |
| Script or handwritten typefaces    | Antithetical to modernist rationality             |
| Excessive animation or parallax    | Motion should be subtle and functional only       |
| Inconsistent spacing values        | All spacing must come from the 8px scale          |
| Full-border cards with rounded corners | Use bottom-border treatment instead           |
| Colorful backgrounds behind text   | Use white or #F5F5F5 only                        |
| Icon-heavy navigation              | Text labels with proper typography are sufficient |
| More than two font weights on a page | Weight is a tool, not a toy                    |

---

## Accessibility Notes

The Vignelli style's emphasis on high contrast and clear hierarchy naturally
supports accessibility, but several items require attention:

- **Color contrast**: #D40000 on white (#FFFFFF) achieves a 6.9:1 ratio (AAA).
  #555555 on white achieves 7.0:1 (AAA). All text colors pass WCAG AA minimum.
- **Focus indicators**: All interactive elements must have visible focus rings
  (`focus:ring-2 focus:ring-black focus:ring-offset-2`). Never remove outlines
  without providing an alternative.
- **Touch targets**: Buttons must be at least 44px tall on mobile (py-3 + text).
- **Motion**: Respect `prefers-reduced-motion` — disable transitions for users
  who request it.
- **Semantic HTML**: The visual style relies on proper heading hierarchy
  (h1 > h2 > h3). Never use heading tags for visual sizing alone.

---

## Use Cases

### Best For

- SaaS dashboards and enterprise software
- Documentation sites and developer tools
- Corporate brands and annual reports
- Editorial and publishing platforms
- Data-heavy interfaces and admin panels
- Design system documentation itself
- Architecture and engineering firms
- Legal, financial, and institutional brands

### Avoid For

- Children's brands and educational games
- Playful consumer apps (social, gaming, lifestyle)
- Fashion and luxury brands (which need their own typographic voice)
- Organic, natural, and wellness brands
- Event and festival marketing
- Brands that depend on warmth and approachability

---

## Implementation Checklist

Before shipping any Vignelli-style implementation, verify:

- [ ] All type is Helvetica Neue or Inter — no other families present
- [ ] Color palette uses no more than 5 colors total
- [ ] All spacing values come from the 8px-based scale
- [ ] No border-radius exceeds 4px anywhere in the interface
- [ ] Grid is consistent across all breakpoints
- [ ] Headings use uppercase + tracking-wider treatment
- [ ] Interactive states (hover, focus, active, disabled) are defined for all components
- [ ] Content does not exceed 1440px max-width
- [ ] Mobile layout stacks cleanly to single-column
- [ ] No decorative elements, gradients, or ornamental shadows exist
- [ ] Focus indicators are visible on all interactive elements
- [ ] Bottom-border card treatment is used instead of full-border boxes

---

## Cross-References

- `knowledge/design/STYLE_ROUTER.md` — Style selection logic and routing
- `knowledge/design/style_fusion_engine_knowledge.md` — High compatibility with Crouwel (0.95), Munari (0.90), Hara (0.90)
- `knowledge/system/validation_rules.md` — Quality checks and validation criteria

---

## Changelog

| Version | Date       | Notes                              |
|---------|------------|------------------------------------|
| 1.0.0   | 2025-01-15 | Initial token set and components   |
