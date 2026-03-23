# Brand Identity Builder

> Systematic creation of complete brand identities with code-ready design tokens

## Overview

This skill guides the systematic creation of a complete brand identity. It produces code-ready design tokens, Tailwind configuration, component specifications, and brand guidelines that can be directly implemented in a web project.

The output follows the same token schema used by all 10 style skills in this system, ensuring seamless integration.

## Process

### Phase 1: Discovery

#### Brand Questionnaire

Gather the following information before making any design decisions:

1. **Brand Name**: What is the brand called?
2. **Industry**: What sector does the brand operate in?
3. **Target Audience**: Who are the primary, secondary, and tertiary users?
   - Demographics (age, location, income level)
   - Psychographics (values, lifestyle, motivations)
   - Technical proficiency level
4. **Brand Values**: What 3-5 values define this brand?
5. **Competitors**: Name 3-5 visual competitors to analyze
6. **Tone**: Where does the brand fall on these spectra?
   - Formal ←→ Casual
   - Serious ←→ Playful
   - Traditional ←→ Modern
   - Luxury ←→ Accessible
   - Technical ←→ Simple
7. **Existing Assets**: Does the brand have existing colors, logos, or fonts?
8. **Technical Constraints**: What platforms (web, mobile, native)? Dark mode needed?

#### Audience Analysis Framework

For each audience segment, define:
- **Who**: Demographics + psychographics
- **What**: Their primary jobs-to-be-done
- **Where**: Preferred devices and contexts of use
- **Why**: Motivations and pain points
- **Visual Expectations**: What design patterns they're familiar with

#### Competitive Visual Audit

For each competitor, analyze:
- Color palette and primary brand color
- Typography choices (serif vs. sans-serif, weight usage)
- Layout density (spacious vs. compact)
- Corner treatment (sharp vs. rounded)
- Shadow usage (flat vs. elevated)
- Motion style (none, subtle, expressive)
- Overall impression (3 adjectives)

**Goal**: Identify the visual landscape and find differentiation opportunities.

### Phase 2: Style Selection

Route to the appropriate style reference:

1. **Single Style**: Consult `knowledge/design/STYLE_ROUTER.md` to match project requirements to one of 10 styles
2. **Custom Style**: Define custom parameters without following a specific designer
3. **Style Fusion**: Consult `knowledge/design/style_fusion_engine_knowledge.md` to combine two styles

**Decision Criteria**:
- Match brand personality traits to style attributes
- Consider industry conventions (but don't be bound by them)
- Evaluate audience visual preferences
- Check competitor differentiation (avoid matching competitors)

### Phase 3: Identity Definition

#### Brand Personality Traits

Select 3-5 adjectives that define the brand's visual personality:

| Spectrum | Example Traits |
|----------|---------------|
| Energy | Calm, Serene, Balanced, Dynamic, Energetic, Explosive |
| Tone | Formal, Professional, Approachable, Casual, Playful, Irreverent |
| Sophistication | Simple, Clean, Refined, Elegant, Luxurious, Opulent |
| Innovation | Classic, Established, Contemporary, Modern, Innovative, Avant-garde |
| Warmth | Cold, Neutral, Warm, Friendly, Intimate, Cozy |

#### Color Development

**Primary Color Selection**:
- Consider industry associations (blue=trust/tech, green=health/nature, red=energy/food)
- Check against competitor palettes for differentiation
- Validate emotional resonance with brand personality
- Reference `knowledge/design/visual_psychology_knowledge.md` for color psychology

**Full Palette Generation**:
- **Primary**: Brand's main color — CTAs, emphasis, brand marks
- **Secondary**: Supporting structure — headings, navigation, dark elements
- **Surface**: Page backgrounds (usually white or near-white)
- **Surface-alt**: Alternate sections for visual rhythm
- **Muted**: Borders, dividers, subtle backgrounds
- **Accent**: Secondary highlight — badges, notifications, complementary emphasis
- **Text-primary**: Main reading text
- **Text-secondary**: Supporting text, captions, metadata
- **Success**: Confirmation, completion (green family)
- **Warning**: Caution, attention needed (yellow/amber family)
- **Error**: Problems, destructive actions (red family)
- **Info**: Informational, tips (blue family)

**Accessibility Validation** (WCAG 2.1 AA):
- Body text on surface: minimum 4.5:1 contrast ratio
- Large text (18px+) on surface: minimum 3:1 contrast ratio
- Interactive elements: minimum 3:1 against adjacent colors
- Do not rely on color alone to convey information

#### Typography Selection

**Heading Typeface**: Personality-forward
- Serif → traditional, authoritative, editorial
- Sans-serif → modern, clean, approachable
- Display → expressive, distinctive, brand-defining
- Consider: weight range, language support, licensing

**Body Typeface**: Readability-first
- Must be highly readable at 14-16px
- Good x-height for screen rendering
- Available in regular, medium, semibold minimum
- Pair with heading font harmoniously

**Type Scale** (using modular ratio):
- Minor third (1.2): compact, information-dense
- Major third (1.25): balanced, versatile (RECOMMENDED DEFAULT)
- Perfect fourth (1.333): expressive, editorial
- Golden ratio (1.618): dramatic, display-heavy

#### Spacing & Layout

**Spacing Scale**: Choose a base unit and multiplier system
- 4px base: compact, data-dense (Crouwel-like)
- 8px base: balanced, standard (RECOMMENDED DEFAULT)
- Content density: compact (less padding), comfortable (standard), spacious (Hara-like)

**Grid System**:
- Mobile: 4 columns
- Tablet: 8 columns
- Desktop: 12 columns
- Gutter size reflects density choice

#### Shape Language

**Corner Radius Philosophy**:
- 0px: Serious, precise, systematic, editorial
- 4-6px: Subtle softness, professional, clean
- 8-12px: Friendly, approachable, modern (MOST VERSATILE)
- 16px+: Playful, casual, consumer-friendly
- 9999px (full): Pills, bubbles, very casual

**Shadow Philosophy**:
- None/minimal: Flat, modern, content-focused
- Subtle: Gentle elevation, card-based layouts
- Pronounced: Layered depth, z-axis composition
- Colored: Expressive, brand-tinted shadows

### Phase 4: Component Scaffolding

After defining the brand identity, scaffold these 5 core components:

#### Component Checklist

- [ ] **Button**: Primary, secondary, ghost, destructive variants
  - States: default, hover, focus, active, disabled
  - Sizes: sm, md, lg
  - With and without icons
- [ ] **Card**: Default, interactive, featured variants
  - Header, body, footer zones
  - Image card variant
  - Hover/click behavior for interactive
- [ ] **Navigation**: Desktop top bar + mobile variant
  - Logo placement
  - Link styling and active state
  - Search input (optional)
  - User menu/avatar
- [ ] **Input**: Text, select, textarea, checkbox, radio
  - Label positioning (above, floating, inline)
  - Helper text and error states
  - Focus ring treatment
  - Disabled state
- [ ] **Modal**: Dialog, confirmation, full-screen variants
  - Overlay treatment
  - Entry/exit animation
  - Header, body, footer zones
  - Close mechanism

Each component should specify:
- Full Tailwind class strings for every variant and state
- HTML structure skeleton
- Responsive behavior at each breakpoint
- Accessibility requirements (ARIA, focus management, keyboard)

### Phase 5: Handoff

Generate all deliverables in this order:

1. **Design Tokens JSON** — Filled output template (see below)
2. **Tailwind Configuration** — Complete tailwind.config.js extend block
3. **Component Specifications** — Tailwind classes for all 5 components
4. **Brand Guidelines Summary** — Voice, color usage rules, typography rules, spacing rules
5. **Anti-Patterns List** — What to avoid with this brand

## Output Template

When the brand identity builder completes, produce a filled version of this JSON:

```json
{
  "meta": {
    "brand": "[Brand Name]",
    "version": "1.0.0",
    "style_base": "[selected style, fusion, or 'custom']",
    "generated": "[YYYY-MM-DD]",
    "personality": ["trait1", "trait2", "trait3"]
  },
  "color": {
    "primary": { "value": "#______", "usage": "Brand accent, primary CTAs, key UI elements" },
    "secondary": { "value": "#______", "usage": "Supporting elements, secondary structure" },
    "surface": { "value": "#______", "usage": "Page backgrounds, card backgrounds" },
    "surface-alt": { "value": "#______", "usage": "Alternate sections, subtle differentiation" },
    "muted": { "value": "#______", "usage": "Borders, dividers, subtle backgrounds" },
    "accent": { "value": "#______", "usage": "Highlights, notifications, badges" },
    "text-primary": { "value": "#______", "usage": "Headings, primary body text" },
    "text-secondary": { "value": "#______", "usage": "Supporting text, labels, captions" },
    "success": { "value": "#______", "usage": "Success states, confirmations" },
    "warning": { "value": "#______", "usage": "Warning states, caution indicators" },
    "error": { "value": "#______", "usage": "Error states, destructive actions" },
    "info": { "value": "#______", "usage": "Informational states, tips" }
  },
  "typography": {
    "family": {
      "heading": "[Font Name], [Fallback], sans-serif",
      "body": "[Font Name], [Fallback], sans-serif",
      "display": "[Font Name], [Fallback], sans-serif",
      "mono": "[Font Name], [Fallback], monospace"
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
      "5xl": "3rem",
      "display": "[size]rem"
    },
    "weight": {
      "light": 300,
      "regular": 400,
      "medium": 500,
      "semibold": 600,
      "bold": 700,
      "black": 900
    },
    "lineHeight": {
      "tight": 1.1,
      "snug": 1.25,
      "normal": 1.5,
      "relaxed": 1.625,
      "loose": 1.75
    }
  },
  "spacing": {
    "unit": "[4|8]px",
    "scale": []
  },
  "radius": {
    "none": "0",
    "sm": "[value]",
    "md": "[value]",
    "lg": "[value]",
    "xl": "[value]",
    "full": "9999px"
  },
  "shadow": {
    "sm": "[value]",
    "md": "[value]",
    "lg": "[value]",
    "xl": "[value]"
  },
  "motion": {
    "duration": {
      "fast": "[value]ms",
      "normal": "[value]ms",
      "slow": "[value]ms"
    },
    "easing": {
      "default": "cubic-bezier([values])",
      "in": "cubic-bezier([values])",
      "out": "cubic-bezier([values])",
      "bounce": "cubic-bezier([values])"
    }
  }
}
```

## Tailwind Configuration Template

```javascript
// tailwind.config.js — generated by Brand Identity Builder
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '/* from tokens */',
          secondary: '/* from tokens */',
          surface: '/* from tokens */',
          'surface-alt': '/* from tokens */',
          muted: '/* from tokens */',
          accent: '/* from tokens */',
          'text-primary': '/* from tokens */',
          'text-secondary': '/* from tokens */',
          success: '/* from tokens */',
          warning: '/* from tokens */',
          error: '/* from tokens */',
          info: '/* from tokens */',
        },
      },
      fontFamily: {
        heading: ['/* from tokens */'],
        body: ['/* from tokens */'],
        display: ['/* from tokens */'],
        mono: ['/* from tokens */'],
      },
      borderRadius: { /* from tokens */ },
      boxShadow: { /* from tokens */ },
      transitionDuration: { /* from tokens */ },
      transitionTimingFunction: { /* from tokens */ },
    },
  },
}
```

## Handoff Format

The brand identity builder's output connects to the rest of the system:

1. **Token JSON** → Can be used directly or as input to any style SKILL.md
2. **Tailwind Config** → Drop into any Tailwind project's config
3. **Component Specs** → Paste Tailwind classes directly into JSX/HTML
4. **Style Reference** → The selected style's SKILL.md remains the authoritative reference for edge cases

**Integration Path**: Brand Identity → Tokens → Tailwind Config → Components → Pages

## Quality Self-Assessment

After generating a brand identity, validate against the scoring rubric from `knowledge/system/validation_rules.md`:

| Criterion | Weight | Check |
|-----------|--------|-------|
| Token completeness | 20% | All color, typography, spacing, radius, shadow, motion categories present |
| Component coverage | 20% | All 5 core components defined with all variants and states |
| Anti-pattern compliance | 15% | No violations of selected style's anti-pattern list |
| Responsive coverage | 15% | All 4 breakpoints addressed with specific adaptation rules |
| Accessibility | 15% | Color contrast ≥ 4.5:1, focus visible, keyboard navigable |
| Consistency | 15% | All values traceable to defined tokens, no off-system values |

**Minimum passing score: 80%**

## Cross-References

- `knowledge/design/STYLE_ROUTER.md` — Style selection logic
- `knowledge/design/style_fusion_engine_knowledge.md` — For style combination projects
- `knowledge/design/visual_psychology_knowledge.md` — Color and shape psychology
- `knowledge/design/brand_systems_knowledge.md` — Brand architecture knowledge
- `knowledge/ux/UX_ROUTER.md` — For UX decisions after brand identity is set
- `knowledge/system/validation_rules.md` — Quality validation checks
- `knowledge/system/dependency_graph.md` — System file relationships
