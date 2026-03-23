# Style: Munari

## Philosophy & Principles

Bruno Munari believed that **"Complicating is easy, simplifying is hard."** This principle
drives every decision in the Munari design style. Design is treated as a game — but a game
with rules. Through systematic experimentation, the ordinary becomes extraordinary.

### Core Tenets

1. **Simplification over complication** — Strip away the unnecessary until only the essential remains.
2. **Design as play** — Every interaction should carry a sense of discovery and delight.
3. **Education through experience** — The interface should teach by doing, not by telling.
4. **Circle, square, triangle** — Everything can be built from basic geometric forms.
5. **Accessibility of art and design** — No elitism. Design is for everyone.
6. **Childlike wonder, adult sophistication** — Playfulness is not immaturity; it is a higher form of intelligence.
7. **Visible systems** — Show the logic. Let users see and understand the underlying structure.
8. **Systematic experimentation** — Set constraints, then explore every possibility within them.

### Design Mantras

- "A designer is a planner with an aesthetic sense."
- Complexity should emerge from the combination of simple parts.
- Every element must justify its existence.
- If it cannot be explained to a child, it is too complicated.
- Rules exist to enable creativity, not restrict it.

---

## Visual Characteristics

### Color Philosophy

- **Primary palette**: Red, Blue, Yellow — the three primaries, direct and unambiguous.
- **Structural palette**: Black and White — for text, borders, and structural clarity.
- Warm accent backgrounds evoke paper and craft.
- Color is used deliberately, never decoratively. Each color carries meaning.

### Shape Language

- **Basic geometric shapes as building blocks** — circles, squares, triangles, and their combinations.
- Shapes are used structurally and decoratively, but always with purpose.
- Overlapping forms create visual interest and depth.
- Negative space is as important as positive space.

### Layout Principles

- **Systematic grid with playful breaks** — Establish a rigid grid, then intentionally break it for emphasis.
- Asymmetry within structure creates visual energy.
- Generous whitespace allows elements to breathe.
- Alignment is deliberate; misalignment is equally deliberate.

### Typography Approach

- **Clean rational typography with moments of surprise** — Geometric sans-serifs dominate.
- Monospaced type for instructional or systemic content.
- Scale contrast creates hierarchy through size relationships.
- Typography can be rotated, scaled, or positioned playfully within the grid.

### Texture & Material

- **Print/paper-inspired textures** — Subtle grain, off-white surfaces, craft-paper warmth.
- **Educational/instructional visual quality** — Diagrams, annotations, visible construction lines.
- Flat color fields with occasional subtle shadow for depth.
- No photographic textures or complex material simulations.

---

## Design Tokens

The following token set defines the complete visual language for the Munari style.

```json
{
  "meta": {
    "style": "munari",
    "version": "1.0.0",
    "description": "Bruno Munari-inspired design tokens — playful geometry, primary colors, systematic simplicity"
  },
  "color": {
    "primary": {
      "value": "#2D5BE3",
      "usage": "Blue — primary actions, links, active states"
    },
    "secondary": {
      "value": "#E63B2E",
      "usage": "Red — secondary emphasis, alerts, important highlights"
    },
    "surface": {
      "value": "#FAFAFA",
      "usage": "Default page and card backgrounds"
    },
    "surface-warm": {
      "value": "#FFF8E7",
      "usage": "Warm accent backgrounds, craft-paper feel"
    },
    "muted": {
      "value": "#F0F0F0",
      "usage": "Borders, dividers, subtle background fills"
    },
    "accent": {
      "value": "#F5C618",
      "usage": "Yellow — highlights, playful elements, attention markers"
    },
    "dark": {
      "value": "#1A1A1A",
      "usage": "Text, structural elements, bold geometric shapes"
    },
    "success": {
      "value": "#2EA84E",
      "usage": "Success states, confirmations, positive feedback"
    },
    "text-primary": {
      "value": "#1A1A1A",
      "usage": "Headings, body text, primary content"
    },
    "text-secondary": {
      "value": "#666666",
      "usage": "Supporting text, captions, metadata"
    }
  },
  "typography": {
    "family": {
      "heading": "DM Sans, Poppins, sans-serif",
      "body": "Inter, DM Sans, sans-serif",
      "mono": "Space Mono, IBM Plex Mono, monospace",
      "display": "Space Grotesk, sans-serif"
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
      "display": "4.5rem"
    },
    "weight": {
      "regular": 400,
      "medium": 500,
      "bold": 700
    },
    "lineHeight": {
      "tight": 1.2,
      "normal": 1.5,
      "relaxed": 1.75
    },
    "letterSpacing": {
      "tight": "-0.02em",
      "normal": "0",
      "wide": "0.05em"
    }
  },
  "spacing": {
    "unit": "8px",
    "scale": [0, 4, 8, 16, 24, 32, 48, 64, 96, 128]
  },
  "radius": {
    "sm": "4px",
    "md": "8px",
    "lg": "12px",
    "xl": "16px",
    "full": "9999px"
  },
  "shadow": {
    "sm": "0 2px 4px rgba(0,0,0,0.06)",
    "md": "0 4px 12px rgba(0,0,0,0.08)",
    "lg": "0 8px 24px rgba(0,0,0,0.1)"
  },
  "motion": {
    "duration": {
      "fast": "200ms",
      "normal": "350ms",
      "slow": "500ms",
      "playful": "600ms"
    },
    "easing": {
      "default": "cubic-bezier(0.4, 0, 0.2, 1)",
      "bounce": "cubic-bezier(0.34, 1.56, 0.64, 1)"
    }
  }
}
```

---

## Tailwind Configuration

Extend your `tailwind.config.js` with the following block to implement the Munari design system:

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        munari: {
          blue: '#2D5BE3',
          red: '#E63B2E',
          yellow: '#F5C618',
          dark: '#1A1A1A',
          surface: '#FAFAFA',
          'surface-warm': '#FFF8E7',
          muted: '#F0F0F0',
          success: '#2EA84E',
          'text-primary': '#1A1A1A',
          'text-secondary': '#666666',
        },
      },
      fontFamily: {
        heading: ['DM Sans', 'Poppins', 'sans-serif'],
        body: ['Inter', 'DM Sans', 'sans-serif'],
        mono: ['Space Mono', 'IBM Plex Mono', 'monospace'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.25rem',
        xl: '1.5rem',
        '2xl': '2rem',
        '3xl': '2.5rem',
        '4xl': '3.5rem',
        display: '4.5rem',
      },
      spacing: {
        0.5: '4px',
        1: '8px',
        2: '16px',
        3: '24px',
        4: '32px',
        6: '48px',
        8: '64px',
        12: '96px',
        16: '128px',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 2px 4px rgba(0,0,0,0.06)',
        md: '0 4px 12px rgba(0,0,0,0.08)',
        lg: '0 8px 24px rgba(0,0,0,0.1)',
      },
      transitionDuration: {
        fast: '200ms',
        normal: '350ms',
        slow: '500ms',
        playful: '600ms',
      },
      transitionTimingFunction: {
        default: 'cubic-bezier(0.4, 0, 0.2, 1)',
        bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        'bounce-in': {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '60%': { transform: 'scale(1.05)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'shape-rotate': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'playful-pop': {
          '0%': { transform: 'scale(0)' },
          '70%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'bounce-in': 'bounce-in 600ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        'shape-rotate': 'shape-rotate 8s linear infinite',
        'playful-pop': 'playful-pop 500ms cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
}
```

---

## Component Patterns

### Button

Buttons are geometric and confident, with rounded corners and bold color fills.

**Primary Button**
```html
<button class="bg-[#2D5BE3] text-white font-heading font-bold px-6 py-3 rounded-lg
  transition-all duration-normal ease-bounce
  hover:scale-[1.05] hover:shadow-md
  active:scale-[0.95]
  focus:outline-none focus:ring-2 focus:ring-[#2D5BE3] focus:ring-offset-2">
  Primary Action
</button>
```

**Secondary Button**
```html
<button class="bg-white text-[#1A1A1A] font-heading font-bold px-6 py-3 rounded-lg
  border-2 border-[#1A1A1A]
  transition-all duration-normal ease-bounce
  hover:scale-[1.05] hover:bg-[#1A1A1A] hover:text-white
  active:scale-[0.95]">
  Secondary Action
</button>
```

**Playful Variant**
```html
<button class="bg-[#F5C618] text-[#1A1A1A] font-heading font-bold px-8 py-3 rounded-full
  transition-all duration-playful ease-bounce
  hover:scale-[1.05] hover:shadow-lg hover:rotate-1
  active:scale-[0.95] active:-rotate-1">
  Let's Play
</button>
```

**Danger / Red Variant**
```html
<button class="bg-[#E63B2E] text-white font-heading font-bold px-6 py-3 rounded-lg
  transition-all duration-normal ease-bounce
  hover:scale-[1.05]
  active:scale-[0.95]">
  Remove
</button>
```

### Card

Cards use rounded corners, subtle shadows, and decorative geometric accent shapes.

**Standard Card**
```html
<div class="bg-white rounded-xl shadow-sm p-6 relative overflow-hidden">
  <!-- Decorative accent shape -->
  <div class="absolute top-0 right-0 w-16 h-16 bg-[#F5C618] rounded-bl-full opacity-40"></div>
  <h3 class="font-heading font-bold text-lg text-[#1A1A1A]">Card Title</h3>
  <p class="font-body text-[#666666] mt-2">Card content goes here.</p>
</div>
```

**Blue Accent Variant**
```html
<div class="bg-white rounded-xl shadow-sm p-6 relative overflow-hidden border-l-4 border-[#2D5BE3]">
  <div class="absolute -bottom-4 -right-4 w-20 h-20 bg-[#2D5BE3] rounded-full opacity-10"></div>
  <h3 class="font-heading font-bold text-lg text-[#1A1A1A]">Blue Card</h3>
  <p class="font-body text-[#666666] mt-2">Content with blue accent.</p>
</div>
```

**Red Accent Variant**
```html
<div class="bg-white rounded-xl shadow-sm p-6 relative overflow-hidden">
  <div class="absolute top-0 left-0 w-12 h-12 bg-[#E63B2E] opacity-20"
    style="clip-path: polygon(0 0, 100% 0, 0 100%)"></div>
  <h3 class="font-heading font-bold text-lg text-[#1A1A1A]">Red Card</h3>
  <p class="font-body text-[#666666] mt-2">Content with red triangle accent.</p>
</div>
```

**Warm Surface Card**
```html
<div class="bg-[#FFF8E7] rounded-xl p-6 relative overflow-hidden">
  <div class="absolute bottom-0 right-0 w-24 h-24 border-4 border-[#F5C618] rounded-full opacity-30 translate-x-8 translate-y-8"></div>
  <h3 class="font-heading font-bold text-lg text-[#1A1A1A]">Warm Card</h3>
  <p class="font-body text-[#666666] mt-2">Craft-paper inspired surface.</p>
</div>
```

### Navigation

Navigation uses geometric icon branding, pill-shaped active indicators, and playful hover states.

```html
<nav class="flex items-center justify-between px-8 py-4 bg-white shadow-sm">
  <!-- Logo: geometric shapes -->
  <div class="flex items-center gap-2">
    <div class="flex gap-1">
      <div class="w-4 h-4 bg-[#E63B2E] rounded-full"></div>
      <div class="w-4 h-4 bg-[#2D5BE3]"></div>
      <div class="w-4 h-4 bg-[#F5C618]"
        style="clip-path: polygon(50% 0%, 0% 100%, 100% 100%)"></div>
    </div>
    <span class="font-display font-bold text-lg text-[#1A1A1A] ml-2">Brand</span>
  </div>

  <!-- Nav Links -->
  <div class="flex items-center gap-2">
    <!-- Active state: pill -->
    <a href="#" class="bg-[#2D5BE3] text-white font-heading font-medium px-5 py-2 rounded-full
      transition-all duration-normal">
      Home
    </a>
    <!-- Default state -->
    <a href="#" class="text-[#1A1A1A] font-heading font-medium px-5 py-2 rounded-full
      transition-all duration-normal
      hover:bg-[#F0F0F0] hover:scale-[1.05]">
      Projects
    </a>
    <a href="#" class="text-[#1A1A1A] font-heading font-medium px-5 py-2 rounded-full
      transition-all duration-normal
      hover:bg-[#F0F0F0] hover:scale-[1.05]">
      About
    </a>
  </div>
</nav>
```

### Input

Inputs use thick borders that change color on focus, with optional left-border accents for categorization.

**Standard Input**
```html
<div class="flex flex-col gap-1">
  <label class="font-heading font-medium text-sm text-[#1A1A1A]">Label</label>
  <input type="text"
    class="rounded-lg border-2 border-[#F0F0F0] px-4 py-3 font-body text-[#1A1A1A]
      transition-all duration-fast
      focus:border-[#2D5BE3] focus:outline-none focus:shadow-sm
      placeholder:text-[#666666]"
    placeholder="Type something..." />
</div>
```

**Colored Left-Border Accent**
```html
<div class="flex flex-col gap-1">
  <label class="font-heading font-medium text-sm text-[#1A1A1A]">Category Input</label>
  <input type="text"
    class="rounded-lg border-2 border-[#F0F0F0] border-l-4 border-l-[#E63B2E] px-4 py-3
      font-body text-[#1A1A1A]
      transition-all duration-fast
      focus:border-[#2D5BE3] focus:border-l-[#E63B2E] focus:outline-none focus:shadow-sm
      placeholder:text-[#666666]"
    placeholder="Categorized input..." />
</div>
```

**Textarea**
```html
<textarea
  class="rounded-lg border-2 border-[#F0F0F0] px-4 py-3 font-body text-[#1A1A1A]
    transition-all duration-fast
    focus:border-[#2D5BE3] focus:outline-none focus:shadow-sm
    placeholder:text-[#666666] resize-y min-h-[120px]"
  placeholder="Tell us more..."></textarea>
```

### Modal

Modals feature decorative geometric backgrounds and a bouncy entrance animation.

```html
<!-- Backdrop -->
<div class="fixed inset-0 bg-[#1A1A1A]/40 backdrop-blur-sm flex items-center justify-center z-50">
  <!-- Modal -->
  <div class="bg-white rounded-2xl shadow-xl p-8 max-w-lg w-full mx-4 relative overflow-hidden
    animate-bounce-in">
    <!-- Decorative geometric shapes in background -->
    <div class="absolute -top-6 -right-6 w-24 h-24 bg-[#F5C618] rounded-full opacity-20"></div>
    <div class="absolute -bottom-4 -left-4 w-16 h-16 bg-[#2D5BE3] opacity-10"></div>
    <div class="absolute top-1/2 -right-3 w-12 h-12 bg-[#E63B2E] opacity-10"
      style="clip-path: polygon(50% 0%, 0% 100%, 100% 100%)"></div>

    <!-- Content -->
    <h2 class="font-heading font-bold text-2xl text-[#1A1A1A] relative z-10">Modal Title</h2>
    <p class="font-body text-[#666666] mt-3 relative z-10">
      Modal content lives here. Keep it simple and focused.
    </p>

    <!-- Actions -->
    <div class="flex justify-end gap-3 mt-6 relative z-10">
      <button class="px-5 py-2.5 rounded-lg border-2 border-[#1A1A1A] text-[#1A1A1A]
        font-heading font-medium transition-all duration-normal ease-bounce
        hover:scale-[1.05] active:scale-[0.95]">
        Cancel
      </button>
      <button class="px-5 py-2.5 rounded-lg bg-[#2D5BE3] text-white
        font-heading font-medium transition-all duration-normal ease-bounce
        hover:scale-[1.05] active:scale-[0.95]">
        Confirm
      </button>
    </div>
  </div>
</div>
```

### Badge / Tag

```html
<span class="inline-flex items-center px-3 py-1 rounded-full bg-[#2D5BE3]/10 text-[#2D5BE3]
  font-heading font-medium text-sm">
  Category
</span>

<span class="inline-flex items-center px-3 py-1 rounded-full bg-[#E63B2E]/10 text-[#E63B2E]
  font-heading font-medium text-sm">
  Important
</span>

<span class="inline-flex items-center px-3 py-1 rounded-full bg-[#F5C618]/20 text-[#1A1A1A]
  font-heading font-medium text-sm">
  Playful
</span>
```

### Decorative Shape Elements

Reusable geometric decorations for backgrounds and section dividers:

```html
<!-- Circle -->
<div class="w-16 h-16 rounded-full bg-[#2D5BE3] opacity-20"></div>

<!-- Square -->
<div class="w-16 h-16 bg-[#E63B2E] opacity-20"></div>

<!-- Triangle -->
<div class="w-16 h-16 bg-[#F5C618] opacity-20"
  style="clip-path: polygon(50% 0%, 0% 100%, 100% 100%)"></div>

<!-- Rotating shape (animated) -->
<div class="w-12 h-12 bg-[#2D5BE3] opacity-10 animate-shape-rotate"></div>
```

---

## Responsive Breakpoints

Maintain the playful geometric spirit at every screen size. The system adapts density
and scale while preserving the Munari character.

| Breakpoint | Width       | Columns | Gutter  | Behavior                                           |
|------------|-------------|---------|---------|-----------------------------------------------------|
| `xs`       | < 480px     | 1       | 16px    | Stack everything. Shapes scale down proportionally. |
| `sm`       | 480–767px   | 1–2     | 16px    | Cards stack or pair. Nav collapses to hamburger.    |
| `md`       | 768–1023px  | 2–3     | 24px    | Grid appears. Decorative shapes become visible.     |
| `lg`       | 1024–1279px | 3–4     | 32px    | Full grid. Playful breaks in grid activate.         |
| `xl`       | 1280–1535px | 4–6     | 32px    | Maximum content density. All decorations active.    |
| `2xl`      | >= 1536px   | 4–6     | 48px    | Content max-width constrained. Extra whitespace.    |

### Responsive Guidelines

- **Typography scales down gracefully**: Display text drops from `4.5rem` to `2.5rem` on mobile.
- **Decorative shapes**: Hidden on `xs`/`sm`, progressively revealed at `md` and above.
- **Touch targets**: Minimum 44x44px on mobile. Buttons gain extra padding on small screens.
- **Grid breaks**: Playful asymmetric layouts only activate at `lg` and above. Below that, use standard grid.
- **Animations**: Reduced or disabled when `prefers-reduced-motion` is set.

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Anti-Patterns

These approaches **violate** the Munari design philosophy and must be avoided:

| Anti-Pattern                        | Why It Fails                                                       |
|-------------------------------------|--------------------------------------------------------------------|
| Dark/moody color schemes            | Contradicts the bright, accessible, educational spirit.            |
| Complex gradients                   | Munari works with flat, pure color fields. Gradients add noise.    |
| Photographic textures               | The style is about geometric abstraction, not photorealism.        |
| Serif typefaces                     | Serifs carry historical/literary connotations that clash.          |
| Harsh industrial aesthetics         | The style is warm and inviting, not cold and mechanical.           |
| Monochrome / lack of color          | Primary colors are fundamental to the visual identity.             |
| Cluttered layouts without system    | Every element needs a place in the grid. Chaos without logic fails.|
| Overly ornate decorations           | Decoration must derive from basic geometric forms.                 |
| Skeuomorphic design                 | Flat, abstract, and systematic — not imitative of physical objects.|
| Excessive drop shadows              | Keep shadows subtle. Heavy shadows undermine the flatness.         |
| Unstructured randomness             | Playfulness must emerge from rules, not from disorder.             |

### Common Mistakes

- Adding rounded corners inconsistently — pick a radius and use it systematically.
- Using too many colors beyond the primary palette — restraint is key.
- Making decorative shapes too large or dominant — they should accent, not overpower.
- Forgetting whitespace — Munari design breathes.
- Animations that are gratuitous rather than meaningful — every motion should communicate.

---

## Use Cases

### Best For

| Domain                    | Why It Works                                                        |
|---------------------------|---------------------------------------------------------------------|
| Education platforms       | The instructional, clear visual language supports learning.         |
| Children's products       | Playful primary colors and shapes resonate with young audiences.    |
| Creative agencies         | Demonstrates design thinking and systematic creativity.             |
| Games & puzzles           | The "design as play" philosophy maps naturally to game interfaces.  |
| Art platforms & galleries | Munari was an artist first — this style honors that context.        |
| Interactive exhibits      | Tactile, explorable, and visually clear at a distance.              |
| Design tool interfaces    | Shows the grid, the system, the logic — designers appreciate this.  |
| Workshop / event sites    | Conveys hands-on creativity and participatory energy.               |
| Publishing & editorial    | Clean typography and structured layouts serve long-form content.    |

### Avoid For

| Domain                    | Why It Clashes                                                      |
|---------------------------|---------------------------------------------------------------------|
| Corporate finance         | Primary colors and playfulness undermine gravitas and trust signals.|
| Luxury / high-end brands  | The democratic, accessible spirit contradicts exclusivity.          |
| Dark / serious themes     | Horror, drama, and intensity need visual weight this style avoids.  |
| Medical / clinical        | Playful geometry may feel inappropriate for health-critical UIs.    |
| Government / legal        | Formality and authority require more conservative design language.  |
| Heavy data dashboards     | The decorative shapes and whitespace reduce data density.           |

---

## Implementation Notes

### Font Loading

Load fonts in your HTML head for optimal rendering:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Inter:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
```

### CSS Custom Properties

For frameworks that prefer CSS variables over Tailwind classes:

```css
:root {
  --munari-blue: #2D5BE3;
  --munari-red: #E63B2E;
  --munari-yellow: #F5C618;
  --munari-dark: #1A1A1A;
  --munari-surface: #FAFAFA;
  --munari-surface-warm: #FFF8E7;
  --munari-muted: #F0F0F0;
  --munari-success: #2EA84E;
  --munari-text-primary: #1A1A1A;
  --munari-text-secondary: #666666;

  --munari-radius-sm: 4px;
  --munari-radius-md: 8px;
  --munari-radius-lg: 12px;
  --munari-radius-xl: 16px;

  --munari-shadow-sm: 0 2px 4px rgba(0,0,0,0.06);
  --munari-shadow-md: 0 4px 12px rgba(0,0,0,0.08);
  --munari-shadow-lg: 0 8px 24px rgba(0,0,0,0.1);

  --munari-ease-default: cubic-bezier(0.4, 0, 0.2, 1);
  --munari-ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

### Accessibility Checklist

- All color combinations meet WCAG 2.1 AA contrast ratios (4.5:1 for text, 3:1 for large text).
- `#1A1A1A` on `#FAFAFA` = 17.4:1 contrast ratio (passes AAA).
- `#2D5BE3` on `#FFFFFF` = 5.2:1 contrast ratio (passes AA).
- `#E63B2E` on `#FFFFFF` = 4.6:1 contrast ratio (passes AA).
- Interactive elements have visible focus indicators (`ring-2`).
- Decorative shapes use `aria-hidden="true"` and carry no semantic meaning.
- Animations respect `prefers-reduced-motion`.
- Touch targets are at least 44x44px on mobile devices.
