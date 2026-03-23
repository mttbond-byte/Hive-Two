# Style: Abloh

## Philosophy & Principles

"Everything is a remix." Virgil Abloh's design philosophy centers on the idea that
nothing is truly original — everything builds on what came before. The creative act
is in the curation, the recontextualization, the subtle shift that makes something
familiar feel entirely new.

### The 3% Approach

Change just 3% of something to make it new. This is the foundational rule. Take an
existing form — a button, a card, a navigation bar — and apply a minimal but
deliberate intervention. A pair of quotation marks. A rotated label. An exposed grid
line. The 3% is what separates design from mere reproduction.

### Quotation Marks as Commentary

Wrapping words in quotation marks — "DESIGN", "BUTTON", "MENU" — is not decoration.
It is meta-commentary. The quotation marks say: this is a thing that calls itself a
button. They create distance between the object and its label, forcing the viewer to
question what they are looking at. Every label becomes self-aware.

### Industrial & Construction Aesthetics

Show the scaffolding. Show the grid. Show the label that says what the thing is.
Construction marks, exposed structure, and raw materiality are not flaws — they are
the design. The aesthetic borrows from architecture, shipping, and manufacturing:
orange safety colors, monospaced stencil text, zip-tie fasteners as accents.

### Bridging High Fashion and Streetwear

This style exists at the intersection of luxury and the street. It treats a website
with the same seriousness as a runway collection, but speaks the language of skate
culture, hip-hop, and youth movements. It is simultaneously high and low, polished
and raw, exclusive and accessible.

### Transparency and Process

Show the work. Show the layers. Show the decisions. Where traditional design hides
its construction, Abloh-inspired design celebrates it. Version numbers, coordinates,
date stamps, and construction notes become part of the visual language. The process
is the product.

---

## Visual Characteristics

### Quotation Marks

Labels wrapped in quotation marks are the signature move. Every significant UI
element gets a label in quotes:

- Buttons: "SUBMIT", "CANCEL", "NEXT"
- Sections: "HERO", "ABOUT", "CONTACT"
- Navigation: "MENU", "HOME", "WORK"
- Form fields: "EMAIL", "PASSWORD", "NAME"
- System messages: "ERROR", "SUCCESS", "LOADING"

### Color Palette

Industrial orange `#FF6B00` is the primary accent. It references construction zones,
safety equipment, and caution tape. The palette is otherwise monochromatic — black
and white form the structural backbone. Red `#FF0000` appears sparingly as a zip-tie
accent: small, bright, intentional.

### Typography

Helvetica is the base, but it is never used straight. It is deconstructed through:

- Cross-outs (~~strikethrough~~ text as a design element)
- Exposed labels in tiny monospaced type
- ALL CAPS with exaggerated letter-spacing
- Oversized display text that bleeds off the viewport
- Mixed weights within a single phrase for emphasis

### Exposed Structure

Grid lines, construction marks, alignment guides, and baseline indicators are left
visible. They are rendered in light gray or dashed lines, as if the developer tools
are permanently open. Coordinates and measurements may appear as decorative labels.

### ALL CAPS with Wide Letter-Spacing

Body text may be mixed case, but headings, labels, navigation items, and buttons are
always uppercase with wide letter-spacing (0.1em to 0.3em). This creates a stenciled,
industrial feel.

### Deliberate Imperfection

Elements are slightly rotated — 1 to 3 degrees — to break the grid intentionally.
This creates tension and visual interest. The rotation is subtle enough to feel
intentional, not broken.

### Zip-Tie Accents

Small colored tags (typically red or orange) attached to elements reference the
iconic Off-White zip-tie. These manifest as small rectangular badges, cable-tie
shapes, or colored tabs anchored to corners of cards, images, or buttons.

### Sharp Geometry

No border-radius. Ever. All corners are sharp 90-degree angles. Rectangles only.
The absence of curves is itself a statement — it references industrial materials,
shipping containers, and raw construction.

---

## Design Tokens

```json
{
  "meta": {
    "style": "abloh",
    "version": "1.0.0",
    "description": "Industrial deconstructed design inspired by Virgil Abloh"
  },
  "color": {
    "primary": {
      "value": "#FF6B00",
      "usage": "Industrial orange — accent, CTAs, labels"
    },
    "secondary": {
      "value": "#000000",
      "usage": "Primary text, structure"
    },
    "surface": {
      "value": "#FFFFFF",
      "usage": "Backgrounds"
    },
    "surface-dark": {
      "value": "#1A1A1A",
      "usage": "Dark mode surfaces"
    },
    "muted": {
      "value": "#F0F0F0",
      "usage": "Light backgrounds, subtle borders"
    },
    "accent": {
      "value": "#FF0000",
      "usage": "Zip-tie red — small accent elements"
    },
    "info": {
      "value": "#0066FF",
      "usage": "Links, informational"
    },
    "text-primary": {
      "value": "#000000",
      "usage": "Headings, body"
    },
    "text-secondary": {
      "value": "#666666",
      "usage": "Supporting text"
    },
    "text-inverse": {
      "value": "#FFFFFF",
      "usage": "Text on dark backgrounds"
    },
    "success": {
      "value": "#00AA44",
      "usage": "Success states"
    },
    "warning": {
      "value": "#FF6B00",
      "usage": "Warning states — same as primary for cohesion"
    },
    "error": {
      "value": "#FF0000",
      "usage": "Error states"
    },
    "border": {
      "value": "#000000",
      "usage": "Borders, dividers — always black, always thin"
    },
    "border-light": {
      "value": "#E0E0E0",
      "usage": "Subtle grid lines, construction marks"
    }
  },
  "typography": {
    "family": {
      "heading": "Helvetica Neue, Inter, sans-serif",
      "body": "Helvetica Neue, Inter, sans-serif",
      "mono": "Courier New, IBM Plex Mono, monospace",
      "display": "Helvetica Neue, Inter, sans-serif"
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
      "regular": 400,
      "bold": 700
    },
    "letterSpacing": {
      "tight": "0.02em",
      "normal": "0.05em",
      "wide": "0.1em",
      "wider": "0.2em",
      "widest": "0.3em"
    },
    "lineHeight": {
      "tight": 1.1,
      "normal": 1.5,
      "relaxed": 1.75
    },
    "transform": "uppercase"
  },
  "spacing": {
    "unit": "8px",
    "scale": [0, 4, 8, 16, 24, 32, 48, 64, 96, 128]
  },
  "radius": {
    "none": "0",
    "DEFAULT": "0"
  },
  "shadow": {
    "sm": "0 2px 4px rgba(0,0,0,0.05)",
    "md": "0 4px 12px rgba(0,0,0,0.08)"
  },
  "border": {
    "width": {
      "thin": "1px",
      "default": "1px",
      "thick": "2px"
    },
    "style": "solid"
  },
  "motion": {
    "duration": {
      "fast": "100ms",
      "normal": "200ms",
      "slow": "400ms"
    },
    "easing": {
      "default": "cubic-bezier(0.25, 0.1, 0.25, 1)",
      "sharp": "cubic-bezier(0.4, 0, 0.2, 1)"
    }
  }
}
```

---

## Tailwind Configuration

Full `extend` block for `tailwind.config.js`:

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        abloh: {
          orange: '#FF6B00',
          black: '#000000',
          white: '#FFFFFF',
          dark: '#1A1A1A',
          muted: '#F0F0F0',
          red: '#FF0000',
          blue: '#0066FF',
          gray: '#666666',
          'border-light': '#E0E0E0',
          success: '#00AA44',
        },
      },
      fontFamily: {
        sans: ['Helvetica Neue', 'Inter', 'sans-serif'],
        mono: ['Courier New', 'IBM Plex Mono', 'monospace'],
        display: ['Helvetica Neue', 'Inter', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1.5' }],
        sm: ['0.875rem', { lineHeight: '1.5' }],
        base: ['1rem', { lineHeight: '1.5' }],
        lg: ['1.25rem', { lineHeight: '1.5' }],
        xl: ['1.5rem', { lineHeight: '1.1' }],
        '2xl': ['2rem', { lineHeight: '1.1' }],
        '3xl': ['2.5rem', { lineHeight: '1.1' }],
        '4xl': ['3.5rem', { lineHeight: '1.1' }],
        display: ['5rem', { lineHeight: '1.0' }],
      },
      letterSpacing: {
        tight: '0.02em',
        normal: '0.05em',
        wide: '0.1em',
        wider: '0.2em',
        widest: '0.3em',
      },
      borderRadius: {
        none: '0',
        DEFAULT: '0',
      },
      boxShadow: {
        sm: '0 2px 4px rgba(0,0,0,0.05)',
        md: '0 4px 12px rgba(0,0,0,0.08)',
      },
      transitionDuration: {
        fast: '100ms',
        normal: '200ms',
        slow: '400ms',
      },
      transitionTimingFunction: {
        default: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
        sharp: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      rotate: {
        '1': '1deg',
        '2': '2deg',
        '3': '3deg',
        '-1': '-1deg',
        '-2': '-2deg',
        '-3': '-3deg',
      },
      spacing: {
        '0.5': '4px',
        '1': '8px',
        '2': '16px',
        '3': '24px',
        '4': '32px',
        '6': '48px',
        '8': '64px',
        '12': '96px',
        '16': '128px',
      },
    },
  },
  plugins: [],
};
```

---

## Component Patterns

### Button

Buttons use sharp corners, black backgrounds, white text, and quotation marks around
the label. The hover state transitions to industrial orange. Some buttons include a
small orange or red zip-tie tag element.

```html
<!-- Primary Button -->
<button
  class="bg-black text-white px-8 py-3 uppercase tracking-widest text-sm
         font-bold hover:bg-[#FF6B00] transition-colors duration-200
         focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:ring-offset-2
         relative"
>
  "SUBMIT"
</button>

<!-- Button with Zip-Tie Tag -->
<button
  class="bg-black text-white px-8 py-3 uppercase tracking-widest text-sm
         font-bold hover:bg-[#FF6B00] transition-colors duration-200
         focus:outline-none focus:ring-2 focus:ring-[#FF6B00] focus:ring-offset-2
         relative"
>
  "SUBMIT"
  <span
    class="absolute -top-2 -right-3 bg-[#FF0000] text-white text-[0.5rem]
           px-1 py-0.5 font-mono rotate-12"
  >
    NEW
  </span>
</button>

<!-- Secondary / Outline Button -->
<button
  class="border border-black text-black px-8 py-3 uppercase tracking-widest
         text-sm font-bold hover:bg-black hover:text-white transition-colors
         duration-200 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]
         focus:ring-offset-2"
>
  "CANCEL"
</button>
```

**Button Rules:**
- Always use quotation marks in the label text: "SUBMIT" not SUBMIT
- No border-radius — sharp corners only
- Letter-spacing: 0.2em or wider
- All text uppercase
- Focus ring uses industrial orange
- Zip-tie tags are optional, used for emphasis (new items, featured CTAs)

---

### Card

Cards use sharp corners, a thin black border, and generous internal whitespace. A
tiny monospaced label reading "CARD" is positioned vertically along the left edge,
rotated -90 degrees.

```html
<div class="border border-black p-8 relative bg-white">
  <!-- Rotated label -->
  <span
    class="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 origin-center
           font-mono text-[0.6rem] tracking-widest text-gray-400 uppercase
           select-none"
  >
    "CARD"
  </span>

  <!-- Card content with left padding to clear label -->
  <div class="ml-6">
    <h3 class="text-xl font-bold uppercase tracking-wider mb-4">"TITLE"</h3>
    <p class="text-base text-gray-600 leading-relaxed mb-6">
      Card body text goes here. Keep it concise.
    </p>
    <button
      class="bg-black text-white px-6 py-2 uppercase tracking-widest text-sm
             font-bold hover:bg-[#FF6B00] transition-colors duration-200"
    >
      "DETAILS"
    </button>
  </div>
</div>
```

**Card Rules:**
- No border-radius
- Border: 1px solid black
- Rotated "CARD" label in monospace, text-gray-400
- Generous padding (p-8 minimum)
- Headings in quotes and uppercase
- Optional: exposed coordinates label in bottom-right corner (e.g., "47.3N, 8.5E")

---

### Navigation

Minimal horizontal navigation. Links are monospaced, uppercase, with wide letter-
spacing. The active state uses a line-through on the previous item and orange color
on the current item. Mobile navigation slides in with numbered items.

```html
<!-- Desktop Navigation -->
<nav class="flex items-center justify-between border-b border-black px-8 py-4">
  <a href="/" class="font-bold text-lg uppercase tracking-widest">"BRAND"</a>

  <div class="hidden md:flex items-center gap-8">
    <a href="/work"
       class="font-mono text-sm uppercase tracking-wider line-through
              text-gray-400 hover:text-black transition-colors">
      "WORK"
    </a>
    <a href="/about"
       class="font-mono text-sm uppercase tracking-wider text-[#FF6B00]
              border-b-2 border-[#FF6B00]">
      "ABOUT"
    </a>
    <a href="/contact"
       class="font-mono text-sm uppercase tracking-wider hover:text-[#FF6B00]
              transition-colors">
      "CONTACT"
    </a>
  </div>

  <!-- Mobile hamburger -->
  <button class="md:hidden font-mono text-sm uppercase tracking-wider">
    "MENU"
  </button>
</nav>

<!-- Mobile Slide-In Navigation -->
<div class="fixed inset-0 bg-white z-50 flex flex-col px-8 py-16">
  <button class="self-end font-mono text-sm uppercase tracking-wider mb-16">
    "CLOSE"
  </button>

  <a href="/work"
     class="font-mono text-3xl uppercase tracking-wider mb-8 flex items-baseline gap-4">
    <span class="text-sm text-gray-400">01</span>
    "WORK"
  </a>
  <a href="/about"
     class="font-mono text-3xl uppercase tracking-wider mb-8 flex items-baseline gap-4
            text-[#FF6B00]">
    <span class="text-sm text-gray-400">02</span>
    "ABOUT"
  </a>
  <a href="/contact"
     class="font-mono text-3xl uppercase tracking-wider mb-8 flex items-baseline gap-4">
    <span class="text-sm text-gray-400">03</span>
    "CONTACT"
  </a>
</div>
```

**Navigation Rules:**
- Desktop: horizontal, monospaced, uppercase
- Active item: orange text + orange bottom border
- Previously visited: line-through + gray
- Mobile: full-screen overlay, numbered items ("01", "02", "03")
- All labels in quotation marks
- No rounded elements anywhere

---

### Input

Inputs use bottom-border-only styling. The label is rendered in monospace, in
quotation marks, above the field. Focus state turns the border industrial orange.

```html
<div class="mb-6">
  <label class="block font-mono text-xs uppercase tracking-widest text-gray-500 mb-2">
    "EMAIL"
  </label>
  <input
    type="email"
    placeholder="you@example.com"
    class="w-full border-0 border-b border-black bg-transparent py-2
           text-base font-sans placeholder-gray-300
           focus:border-[#FF6B00] focus:ring-0 focus:outline-none
           transition-colors duration-200"
  />
</div>

<div class="mb-6">
  <label class="block font-mono text-xs uppercase tracking-widest text-gray-500 mb-2">
    "PASSWORD"
  </label>
  <input
    type="password"
    placeholder="********"
    class="w-full border-0 border-b border-black bg-transparent py-2
           text-base font-sans placeholder-gray-300
           focus:border-[#FF6B00] focus:ring-0 focus:outline-none
           transition-colors duration-200"
  />
</div>

<!-- Input with error state -->
<div class="mb-6">
  <label class="block font-mono text-xs uppercase tracking-widest text-[#FF0000] mb-2">
    "EMAIL" — REQUIRED
  </label>
  <input
    type="email"
    class="w-full border-0 border-b-2 border-[#FF0000] bg-transparent py-2
           text-base font-sans focus:ring-0 focus:outline-none"
  />
  <span class="font-mono text-xs text-[#FF0000] mt-1 block uppercase tracking-wider">
    "FIELD CANNOT BE EMPTY"
  </span>
</div>
```

**Input Rules:**
- Bottom border only — no full borders
- Label in monospace, uppercase, tracking-widest, in quotes
- Focus state: border-[#FF6B00]
- Error state: border-[#FF0000] + red label
- No border-radius
- Transparent background
- Placeholder text in light gray

---

### Modal / Dialog

Modals use sharp corners, a thin border, and an industrial "DIALOG" header label.
The close button is a monospaced multiplication sign.

```html
<!-- Backdrop -->
<div class="fixed inset-0 bg-black/60 z-40 flex items-center justify-center">
  <!-- Modal -->
  <div class="bg-white border border-black w-full max-w-lg mx-4 relative">
    <!-- Header -->
    <div class="flex items-center justify-between border-b border-black px-6 py-3">
      <span class="font-mono text-xs uppercase tracking-widest text-gray-400">
        "DIALOG"
      </span>
      <button
        class="font-mono text-lg hover:text-[#FF6B00] transition-colors
               focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
      >
        &times;
      </button>
    </div>

    <!-- Body -->
    <div class="px-6 py-8">
      <h2 class="text-2xl font-bold uppercase tracking-wider mb-4">"CONFIRM"</h2>
      <p class="text-base text-gray-600 leading-relaxed">
        Are you sure you want to proceed with this action?
      </p>
    </div>

    <!-- Footer -->
    <div class="flex justify-end gap-4 border-t border-black px-6 py-4">
      <button
        class="border border-black text-black px-6 py-2 uppercase tracking-widest
               text-sm font-bold hover:bg-black hover:text-white transition-colors"
      >
        "CANCEL"
      </button>
      <button
        class="bg-black text-white px-6 py-2 uppercase tracking-widest text-sm
               font-bold hover:bg-[#FF6B00] transition-colors"
      >
        "CONFIRM"
      </button>
    </div>
  </div>
</div>
```

**Modal Rules:**
- No border-radius — sharp corners
- Thin black border
- "DIALOG" label in monospace header
- Close button: monospaced multiplication sign (&times;)
- Backdrop: black at 60% opacity
- Header and footer separated by black border lines
- All labels and titles in quotation marks

---

## Responsive Breakpoints

| Breakpoint | Name     | Min Width | Columns | Gutter | Margin | Usage                              |
|------------|----------|-----------|---------|--------|--------|------------------------------------|
| `sm`       | Mobile   | 0px       | 4       | 16px   | 16px   | Single column, stacked layouts     |
| `md`       | Tablet   | 768px     | 8       | 24px   | 32px   | Two columns, side navigation       |
| `lg`       | Desktop  | 1024px    | 12      | 32px   | 48px   | Full layouts, multi-column grids   |
| `xl`       | Wide     | 1440px    | 12      | 32px   | auto   | Max-width container, centered      |

**Responsive Rules:**
- Mobile-first approach
- Navigation collapses to full-screen numbered overlay on `sm`
- Display text scales down proportionally (display: 5rem on `lg`, 3rem on `sm`)
- Cards stack single-column on `sm`, 2-up on `md`, 3-up on `lg`
- Grid lines and construction marks may be hidden on `sm` for clarity
- Maintain generous whitespace at all breakpoints — do not compress spacing
- Zip-tie accents remain visible at all breakpoints

---

## Anti-Patterns

These elements are incompatible with the Abloh style and must be avoided:

### DO NOT USE

- **Organic or flowing shapes** — No blobs, waves, or curved decorative elements.
  Everything is rectilinear.
- **Serif typefaces** — No Times New Roman, Georgia, Playfair Display, or any serif
  font. The style is strictly sans-serif and monospace.
- **Pastoral or natural imagery** — No nature backgrounds, floral patterns, or
  earth-tone palettes. The aesthetic is urban and industrial.
- **Traditional luxury signifiers** — No gold, marble textures, ornate borders, or
  classical motifs. This is anti-luxury luxury.
- **Gradients** — No color gradients of any kind. Flat, solid colors only. The only
  transition is between states (hover, focus), not within a surface.
- **Heavy drop shadows** — Shadows should be minimal or absent. The design relies on
  borders and structure, not elevation illusion.
- **Rounded corners** — No border-radius on any element. All corners are 0.
- **Decorative icons** — No emoji-style or illustrated icons. If icons are needed,
  use minimal line icons or monospaced text symbols.
- **Script or handwritten fonts** — No cursive, script, or calligraphic typefaces.
- **Skeuomorphism** — No fake textures, 3D effects, or real-world material imitation.
- **Centered paragraph text** — Body text should be left-aligned. Center alignment
  is reserved for single-line display text only.
- **Colorful backgrounds** — Backgrounds are white, near-white (#F0F0F0), or
  near-black (#1A1A1A). No colored section backgrounds.

---

## Use Cases

### Best For

- **Fashion brands** — The style speaks the language of contemporary fashion and
  draws direct lineage from Off-White and similar labels.
- **Streetwear labels** — Quotation marks, industrial aesthetics, and zip-tie
  accents are native to streetwear culture.
- **Web3 and crypto projects** — The deconstructed, meta-aware aesthetic aligns with
  the ethos of decentralization and transparency.
- **Youth-oriented brands** — The style resonates with Gen-Z and millennial audiences
  who value irony, self-awareness, and cultural commentary.
- **Creative studios and agencies** — Demonstrates design literacy and willingness to
  break conventions.
- **Cultural events and exhibitions** — Museums, galleries, music festivals, and art
  shows benefit from the intellectual and artistic tone.
- **Portfolio sites** — Designers and creatives can use the style to signal awareness
  of contemporary design discourse.
- **Limited-edition product drops** — The industrial urgency of the palette and
  typography suits time-limited, exclusive releases.

### Avoid For

- **Traditional finance and banking** — The deconstructed aesthetic undermines the
  trust and stability these institutions need to project.
- **B2B enterprise software** — Corporate buyers expect conventional UI patterns.
  The meta-commentary and quotation marks create confusion in professional contexts.
- **Healthcare and medical** — Patients and practitioners need clarity and reassurance,
  not ironic distance and industrial aesthetics.
- **Children's products** — The stark black-and-white palette and industrial tone are
  inappropriate for younger audiences.
- **Government and civic services** — Accessibility and clarity must take absolute
  priority over stylistic expression.
- **E-commerce at scale** — High-volume retail platforms need maximum usability; the
  deliberate friction of this style works against conversion optimization.
- **Legal and compliance** — Quotation marks around labels could create ambiguity in
  contexts where precision of language is legally significant.

---

## Additional Notes

### Accessibility Considerations

While the style is visually striking, ensure:
- Sufficient color contrast (orange #FF6B00 on white does not meet WCAG AA for small
  text — use it on dark backgrounds or for large display text only)
- Quotation marks in labels should be visual only; use `aria-label` without quotes
  for screen readers
- Rotated elements must not contain essential information
- Focus states are clearly visible (the orange ring provides this)
- All interactive elements remain keyboard-navigable

### Dark Mode

Invert the palette:
- Background: #1A1A1A
- Text: #FFFFFF
- Borders: #FFFFFF or #333333
- Orange accent remains #FF6B00
- Zip-tie red remains #FF0000
- Construction marks: #333333

### Animation Philosophy

Motion should be minimal and mechanical. No bouncing, no elastic easing, no playful
animations. Transitions are sharp and fast:
- Use `cubic-bezier(0.25, 0.1, 0.25, 1)` for standard transitions
- Keep durations under 400ms
- Prefer opacity and transform over color transitions
- Page transitions: hard cuts or fast slides, never fades

### Content Voice

The text tone should match the visual style:
- Direct and declarative
- Short sentences
- Occasional self-referential commentary
- Avoid flowery or emotional language
- Technical vocabulary is welcome
- Labels and microcopy should feel like they were printed by a label maker
