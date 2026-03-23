# Design Prompting Frameworks Knowledge

## Purpose
Provides structured frameworks for prompting design generation within the Bondy Design & UX System. These templates help AI agents generate consistent, high-quality design outputs — from design direction to code-ready component implementations.

---

## 1. Design Brief Template

### 1.1 Structured Brief Prompt
Use this template to generate a complete design direction from a project description:

```
DESIGN BRIEF PROMPT:

Project: [Project name and one-line description]
Industry: [Industry/vertical]
Target audience: [Primary audience segment, age, technical level]
Business goal: [What should this design achieve?]
Emotional tone: [3-5 adjectives describing desired feeling]
Competitors/inspiration: [2-3 reference sites or brands]
Constraints: [Platform, framework, accessibility level, timeline]
Existing brand: [Yes/No — if yes, provide brand colors, fonts, logo]

GENERATE:
1. Style recommendation (from the 10 Bondy styles)
2. Color palette (primary, secondary, accent, neutrals, semantic)
3. Typography selection (heading + body + mono fonts)
4. Spacing and layout approach
5. Component style direction (border radius, shadow, density)
6. Key differentiators from competitors
```

### 1.2 Quick Brief (Minimal Input)
When only a few details are available:
```
QUICK DESIGN BRIEF:

"Design a [type of interface] for [audience] that feels [2-3 adjectives]."

Example: "Design a DeFi dashboard for experienced traders that feels technical, fast, and dark."

GENERATE: Style selection + token set + 3 key component patterns
```

### 1.3 Redesign Brief
For improving an existing interface:
```
REDESIGN BRIEF:

Current state: [URL or description of current design]
Problems: [What's wrong with current design? List 3-5 issues]
Keep: [What should be preserved from current design]
Change: [What must change]
Target improvement: [Specific metric or quality to improve]

GENERATE: Revised style direction + token changes + component updates
```

---

## 2. Style-Specific Prompting

### 2.1 Vignelli Style Prompt
```
Apply Vignelli style to [component/page]:
- Grid: Strict 12-column grid, no exceptions
- Typography: Helvetica Neue or Inter, limited to 3 sizes max
- Colors: Black, white, and ONE accent color ([specify or auto-select])
- Spacing: 8px base unit, mathematical progression
- Border radius: 0px (sharp corners always)
- Shadows: None or minimal, sharp-edged
- Decoration: Zero decorative elements — content only
- Density: Generous whitespace, content breathes
- Principle: "Less is more, but every element earns its place"
```

### 2.2 Brody Style Prompt
```
Apply Brody style to [component/page]:
- Typography: Make it the HERO — large, bold, expressive display font
- Layout: Asymmetric, break the grid intentionally
- Colors: High contrast — dark base with electric accents
- Imagery: Photographic with graphic overlays, halftone effects
- Energy: Raw, editorial, magazine-like
- Text treatment: Mix sizes dramatically, tight headlines, overlay on images
- Density: Dense in key areas, breathing room between sections
- Principle: "Typography is visual force, not just information"
```

### 2.3 Abloh Style Prompt
```
Apply Abloh style to [component/page]:
- Typography: Helvetica Neue, with "QUOTATION MARKS" on labels
- Colors: Industrial orange (#FF6600), black, white, construction yellow
- Elements: Zip-tie accents, industrial/utilitarian aesthetic
- Layout: Deconstructed grid — intentional misalignment
- Labels: Surround key terms with quotation marks — "BUTTON", "NAVIGATION"
- Borders: Bold, visible, sometimes dashed
- Principle: "Change 3% to make something new — remix, don't copy"
- Meta: Design that comments on itself
```

### 2.4 Cooper Style Prompt
```
Apply Cooper style to [component/page]:
- Typography: Inter, system-ui, or similar humanist sans-serif
- Colors: Warm palette — blues that lean warm, friendly greens, soft accents
- Border radius: 8-12px (rounded, approachable)
- Spacing: Generous padding, comfortable density
- Shadows: Soft, diffused, welcoming
- Imagery: Inclusive, diverse, real people
- Micro-interactions: Subtle, delightful, not overwhelming
- Accessibility: WCAG AA minimum, clear focus states, large touch targets
- Principle: "Technology serves humans, not the other way around"
```

### 2.5 Hara Style Prompt
```
Apply Hara style to [component/page]:
- Whitespace: EXTREME — let elements breathe, emptiness is the design
- Typography: Thin/light weight, minimal text, every word essential
- Colors: Near-monochrome — white, off-white, light gray, ONE muted accent
- Layout: Centered or asymmetric with vast margins
- Borders: Hairline (1px) or none
- Shadows: None or barely perceptible
- Imagery: Simple, essential, singular subjects
- Density: Very low — sparse is beautiful
- Principle: "Emptiness is not nothing — it's potential waiting to be filled"
```

### 2.6 Scher Style Prompt
```
Apply Scher style to [component/page]:
- Typography: OVERSIZED — headings should dominate, fill space, be architecture
- Colors: Multiple bright, bold colors — don't be shy, paint the canvas
- Layout: Typography IS the layout — text as decoration and structure
- Font mixing: Different weights, sizes, even fonts in a single composition
- Energy: HIGH — playful, bold, unapologetic
- Scale: Go big. Then bigger. Then consider if it's big enough.
- Principle: "Words are pictures. Typography is painting."
```

### 2.7 Munari Style Prompt
```
Apply Munari style to [component/page]:
- Colors: Primary palette — red, blue, yellow, green on white
- Shapes: Geometric — circles, squares, triangles as design elements
- Typography: Clean sans-serif (Futura or similar), clear and readable
- Layout: Grid-based but with moments of playful surprise
- Illustrations: Simple, geometric, educational
- Density: Clear and spacious — like a well-designed children's book
- Interaction: Playful, experimental, discovery-oriented
- Principle: "Complicating is easy, simplifying is hard"
```

### 2.8 Hadid Style Prompt
```
Apply Hadid style to [component/page]:
- Shapes: Flowing curves, no right angles, parametric geometry
- Colors: Dark base with luminous gradients, metallic accents
- Layout: Dynamic, flowing, architectural sense of space
- Borders: Curved, flowing, non-standard
- Shadows: Layered, creating depth and dimension
- Animation: Smooth flowing transitions, parallax effects
- Background: Gradient meshes, flowing abstract shapes
- Principle: "There are 360 degrees — why stick to one?"
```

### 2.9 Crouwel Style Prompt
```
Apply Crouwel style to [component/page]:
- Grid: STRICT — everything aligned, mathematical precision
- Typography: Monospace or geometric sans, constructed letterforms
- Colors: 1-2 colors maximum plus neutrals, systematic application
- Layout: Dense, information-rich, technical
- Borders: Thin, precise, geometric
- Decoration: None — information IS the decoration
- Data display: Tables, grids, structured data presented clearly
- Principle: "The grid is like a doctor's prescription"
```

### 2.10 Kawakubo Style Prompt
```
Apply Kawakubo style to [component/page]:
- Layout: ASYMMETRIC — deliberately challenge expectations
- Colors: Black/white/red or unexpected, challenging combinations
- Typography: Varied, sometimes challenging to read (intentionally)
- Composition: Anti-conventional — subvert navigation norms
- Imagery: Large-scale, artistic, provocative
- Space: Dramatic — either vast emptiness or dense clustering
- Interaction: Make the user think, not just click
- Principle: "I work into the unknown — design should challenge, not comfort"
```

---

## 3. Component-Level Prompting

### 3.1 Button Prompt
```
GENERATE BUTTON COMPONENT:

Style: [selected style]
Variants needed: [primary, secondary, ghost, destructive, link]
Sizes: [sm (32px height), md (40px height), lg (48px height)]
States: [default, hover, active, focus, disabled, loading]
Icon support: [left icon, right icon, icon-only]
Special: [full-width option, icon-only circle variant]

OUTPUT FORMAT: Tailwind classes for each variant × size × state
```

### 3.2 Card Prompt
```
GENERATE CARD COMPONENT:

Style: [selected style]
Variants: [basic, featured, horizontal, compact]
Content: [image, title, description, actions, metadata]
Interaction: [clickable, hoverable, static]
Responsive: [stack on mobile, grid on desktop]

OUTPUT FORMAT: HTML structure + Tailwind classes + hover states
```

### 3.3 Navigation Prompt
```
GENERATE NAVIGATION COMPONENT:

Style: [selected style]
Type: [top-bar, sidebar, tabs, breadcrumbs, mobile-bottom]
Items: [number of primary items]
Features: [search, user menu, notifications, theme toggle]
Responsive: [hamburger on mobile, full on desktop]
Active state: [how to indicate current page]

OUTPUT FORMAT: HTML structure + Tailwind classes + mobile variant
```

### 3.4 Input/Form Prompt
```
GENERATE FORM INPUT COMPONENT:

Style: [selected style]
Types: [text, email, password, number, textarea, select]
Features: [label, placeholder, helper text, error message, character count]
States: [default, focus, filled, error, disabled, readonly]
Validation: [inline validation display]

OUTPUT FORMAT: HTML structure + Tailwind classes + error states
```

### 3.5 Modal/Dialog Prompt
```
GENERATE MODAL COMPONENT:

Style: [selected style]
Sizes: [sm (400px), md (560px), lg (720px), full-screen]
Features: [title, close button, body, footer actions, overlay]
Behavior: [close on overlay click, close on escape, prevent scroll]
Animation: [fade in, slide up, scale]

OUTPUT FORMAT: HTML structure + Tailwind classes + animation CSS
```

---

## 4. Layout Prompting

### 4.1 Grid Layout Prompt
```
GENERATE GRID LAYOUT:

Style: [selected style]
Type: [12-column, auto-fill, masonry, bento]
Items: [number and type of items]
Gap: [based on style tokens]
Responsive: [columns at each breakpoint]

Example output:
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-4">
  <!-- items -->
</div>
```

### 4.2 Page Layout Prompt
```
GENERATE PAGE LAYOUT:

Style: [selected style]
Page type: [marketing-landing, dashboard, content-article, auth, settings]
Sections: [list the sections needed]
Navigation: [type from nav prompt]
Footer: [yes/no, what content]
Responsive behavior: [describe key breakpoint changes]

OUTPUT FORMAT: Full page HTML skeleton + Tailwind classes + responsive classes
```

### 4.3 Responsive Behavior Prompt
```
DEFINE RESPONSIVE BEHAVIOR:

Component/Layout: [what to make responsive]
Breakpoints:
  mobile (<640px): [behavior]
  tablet (640-1024px): [behavior]
  desktop (1024-1280px): [behavior]
  wide (>1280px): [behavior]

OUTPUT FORMAT: Tailwind responsive classes or CSS media queries
```

---

## 5. Color Palette Generation Prompts

### 5.1 Full Palette from Brand Color
```
GENERATE COLOR PALETTE:

Input: Primary brand color [#hex]
Style: [selected style]
Theme: [light, dark, both]
Needs: [primary scale, secondary, accent, neutrals, semantic]

Process:
1. Generate primary scale (50-900) from input color
2. Derive complementary secondary
3. Derive triadic or analogous accent
4. Generate neutral scale with slight warm/cool tint from primary
5. Assign semantic colors (success=green, warning=amber, error=red, info=blue)
6. Verify all combinations meet WCAG AA contrast

OUTPUT FORMAT: JSON token format + CSS custom properties + Tailwind config
```

### 5.2 Palette from Mood/Keywords
```
GENERATE COLOR PALETTE FROM MOOD:

Keywords: [3-5 mood/feeling words]
Industry: [industry context]
Audience: [target audience]
Existing constraints: [any locked colors]

Example: Keywords: "trustworthy, innovative, calm" → Industry: fintech → Audience: professionals
```

### 5.3 Dark Mode Palette Derivation
```
GENERATE DARK MODE PALETTE:

Input: Light mode palette [JSON tokens]
Rules:
- Background: Invert light backgrounds to dark grays (not pure black)
- Text: Invert dark text to light (not pure white)
- Primary: Shift to lighter tint for visibility on dark
- Semantic: Maintain recognizability but adjust for dark background contrast
- Borders: Lighten subtly for visibility
- Shadows: Reduce or eliminate (use borders or glow instead)

OUTPUT FORMAT: Dark theme token set in same schema as light
```

---

## 6. Typography Selection Prompts

### 6.1 Font Pairing Selection
```
SELECT TYPOGRAPHY:

Style: [selected style]
Personality: [3-5 adjectives for the brand]
Content types: [headlines, body text, code, data tables]
Performance budget: [max KB for fonts]
Language support: [languages needed]

PROCESS:
1. Select heading font matching style + personality
2. Select body font with contrast but harmony
3. Select mono font (if needed)
4. Verify readability at target sizes
5. Check file size against budget
6. Confirm language/character support

OUTPUT FORMAT: Font stack declarations + Google Fonts import + fallback stack
```

### 6.2 Type Scale Generation
```
GENERATE TYPE SCALE:

Base size: [16px default]
Scale ratio: [1.125 minor second | 1.2 minor third | 1.25 major third | 1.333 perfect fourth | 1.5 perfect fifth]
Steps needed: [caption, small, base, lg, xl, 2xl, 3xl, 4xl, 5xl]
Line heights: [per step]
Responsive: [should sizes scale down on mobile?]

OUTPUT FORMAT: rem values + Tailwind config + CSS custom properties
```

---

## 7. Code-Generation Prompt Templates

### 7.1 Full Component Code Generation
```
GENERATE COMPONENT CODE:

Component: [Button | Card | Input | Nav | Modal | ...]
Style: [selected style name]
Framework: [HTML+Tailwind | React+Tailwind | Vue+Tailwind]
Tokens: [paste or reference the token set]

Requirements:
- All variants (primary, secondary, ghost, etc.)
- All states (default, hover, active, focus, disabled, loading)
- All sizes (sm, md, lg)
- Responsive behavior
- Accessibility (ARIA attributes, keyboard navigation)
- Dark mode support (if tokens include dark theme)

OUTPUT FORMAT:
```html
<!-- HTML structure with Tailwind classes -->
```
```css
/* Any CSS needed beyond Tailwind */
```
```

### 7.2 Full Page Code Generation
```
GENERATE PAGE CODE:

Page type: [landing | dashboard | auth | settings | content]
Style: [selected style name]
Tokens: [reference token set]
Components used: [list components that should appear on page]
Content: [real content or placeholder descriptions]
Responsive: [yes — all breakpoints]
Dark mode: [yes/no]
Framework: [HTML+Tailwind | React+Tailwind]

OUTPUT FORMAT: Complete page HTML/JSX with all Tailwind classes, responsive, accessible
```

### 7.3 Tailwind Config Generation
```
GENERATE TAILWIND CONFIG:

Tokens: [paste design token JSON]

OUTPUT:
module.exports = {
  theme: {
    extend: {
      colors: { /* from tokens */ },
      fontFamily: { /* from tokens */ },
      fontSize: { /* from tokens */ },
      spacing: { /* from tokens */ },
      borderRadius: { /* from tokens */ },
      boxShadow: { /* from tokens */ },
    }
  }
}
```

### 7.4 CSS Custom Properties Generation
```
GENERATE CSS VARIABLES:

Tokens: [paste design token JSON]
Theme: [light | dark | both with prefers-color-scheme]

OUTPUT:
:root {
  /* Colors */
  --color-primary-50: #hex;
  --color-primary-100: #hex;
  /* ... all tokens as CSS custom properties */
}

@media (prefers-color-scheme: dark) {
  :root {
    /* Dark overrides */
  }
}
```

### 7.5 React Component Template
```
GENERATE REACT COMPONENT:

Component: [Name]
Style: [selected style]
Props: [variant, size, disabled, loading, onClick, children, className, ...]
TypeScript: [yes/no]

OUTPUT:
interface [Component]Props {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  // ...
}

export function [Component]({ variant = 'primary', size = 'md', ...props }: [Component]Props) {
  const classes = cn(
    'base-classes',
    variants[variant],
    sizes[size],
    // ...
  );
  return <element className={classes} {...props} />;
}
```

### 7.6 Responsive Layout Code
```
GENERATE RESPONSIVE LAYOUT:

Layout: [sidebar + main | hero + grid + footer | ...]
Style: [selected style]
Breakpoints:
  mobile: [layout description]
  tablet: [layout description]
  desktop: [layout description]

OUTPUT: HTML with Tailwind responsive utility classes
  <div class="flex flex-col lg:flex-row">
    <aside class="w-full lg:w-64 ...">
    <main class="flex-1 ...">
  </div>
```

---

## 8. Composition Prompts (Multi-Component)

### 8.1 Hero Section
```
GENERATE HERO SECTION:

Style: [selected style]
Content: [headline, subheadline, CTA text, optional image/illustration]
Layout: [centered, split (text+image), full-bleed image with overlay]
Height: [full viewport, 70vh, auto]

OUTPUT: Complete hero HTML + Tailwind classes + responsive
```

### 8.2 Feature Grid
```
GENERATE FEATURE GRID:

Style: [selected style]
Items: [number of features]
Per item: [icon, title, description]
Layout: [2-col, 3-col, 4-col, bento]

OUTPUT: Complete grid HTML + Tailwind classes + responsive
```

### 8.3 Pricing Table
```
GENERATE PRICING TABLE:

Style: [selected style]
Tiers: [number and names]
Features: [list of features with per-tier availability]
CTA: [per tier CTA text]
Highlighted tier: [which tier to emphasize]

OUTPUT: Complete pricing HTML + Tailwind classes + responsive (stack on mobile)
```

### 8.4 Dashboard Layout
```
GENERATE DASHBOARD:

Style: [selected style]
Widgets: [stats cards, chart area, recent activity, data table]
Navigation: [sidebar with sections]
Header: [search, user menu, notifications]

OUTPUT: Complete dashboard layout + components + Tailwind + responsive
```

---

## 9. Prompt Chaining Strategy

For complete design generation, chain prompts in this order:

```
1. Design Brief Prompt → Style selection + direction
2. Color Palette Prompt → Full color token set
3. Typography Prompt → Font selections + type scale
4. Tailwind Config Prompt → Configuration file
5. Component Prompts (priority order) → Individual component code
6. Layout Prompt → Page structures
7. Page Prompt → Complete page compositions
8. Dark Mode Prompt → Theme variant
```

Each prompt's output feeds the next, building up from tokens to complete pages.

---

## Integration Points
- **STYLE_ROUTER.md** — Style selection determines which style prompts to use
- **design_language_knowledge.md** — Language principles inform prompt structure
- **visual_psychology_knowledge.md** — Psychology principles embedded in prompts
- **vibe_design_workflow_knowledge.md** — Prompts map to workflow phases
- **crypto_audience_intelligence_knowledge.md** — Crypto context for specialized prompts
- **Each style SKILL.md** — Provides the tokens referenced in prompts
