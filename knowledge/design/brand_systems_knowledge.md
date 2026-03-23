# Brand Systems Knowledge

## Purpose
Defines the principles, frameworks, and methodologies for designing and maintaining brand systems within the Bondy Design & UX System. A brand system ensures that every touchpoint communicates a coherent identity while allowing for contextual flexibility.

---

## 1. Brand Identity Components

### 1.1 Logo
The cornerstone of visual identity.

**Logo types:**
- **Wordmark**: Brand name as the logo (Google, Coca-Cola)
- **Lettermark**: Initials (IBM, HBO, NASA)
- **Symbol/Icon**: Abstract or pictorial mark (Apple, Nike)
- **Combination**: Symbol + wordmark (Adidas, Burger King)
- **Emblem**: Text enclosed in symbol (Starbucks, Harley-Davidson)

**Logo system requirements:**
```yaml
logo_system:
  primary: "Full-color primary logo"
  secondary: "Simplified or alternate version"
  icon: "App icon / favicon version"
  wordmark: "Text-only version"
  monochrome: "Single-color version (black, white)"
  minimum_size: "Smallest legible size (px and mm)"
  clear_space: "Minimum padding around logo (usually 1x logo height)"
  misuse_examples: "What NOT to do with the logo"
  file_formats:
    vector: ["SVG", "AI", "EPS"]
    raster: ["PNG (transparent)", "JPG (on white)"]
    favicon: ["ICO", "SVG", "PNG 32x32, 192x192, 512x512"]
```

### 1.2 Typography
The voice of the brand in written form.

**Brand typography system:**
```yaml
brand_typography:
  primary_font:
    name: "[Font Name]"
    role: "Headings, hero text, display"
    weights: [400, 600, 700]
    fallback: "[System fallback]"
    license: "[Open source / Commercial / Custom]"

  secondary_font:
    name: "[Font Name]"
    role: "Body text, UI elements, long-form reading"
    weights: [400, 500, 600]
    fallback: "[System fallback]"
    license: "[Open source / Commercial / Custom]"

  mono_font:
    name: "[Font Name]"
    role: "Code, data, technical content"
    weights: [400, 700]
    fallback: "monospace"

  type_scale:
    method: "[modular scale / custom / platform-aligned]"
    ratio: "[e.g., 1.25 major third]"
    base: "16px"
    sizes:
      display: "3rem / 48px"
      h1: "2.25rem / 36px"
      h2: "1.875rem / 30px"
      h3: "1.5rem / 24px"
      h4: "1.25rem / 20px"
      body: "1rem / 16px"
      small: "0.875rem / 14px"
      caption: "0.75rem / 12px"
```

### 1.3 Color
The emotional signature of the brand.

**Brand color system:**
```yaml
brand_colors:
  primary:
    color: "#hex"
    usage: "Primary actions, key brand elements, CTAs"
    ratio: "~10-20% of UI surface"
    tints: ["50", "100", "200", "300"]  # Lighter variants
    shades: ["600", "700", "800", "900"]  # Darker variants

  secondary:
    color: "#hex"
    usage: "Supporting elements, secondary actions"
    ratio: "~5-10% of UI surface"

  accent:
    color: "#hex"
    usage: "Highlights, special elements, attention-grabbing"
    ratio: "~2-5% of UI surface"

  neutrals:
    scale: ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"]
    usage: "Backgrounds, text, borders, dividers"
    ratio: "~60-80% of UI surface"

  semantic:
    success: "#hex"
    warning: "#hex"
    error: "#hex"
    info: "#hex"
```

### 1.4 Imagery
The visual content style that defines the brand world.

**Imagery guidelines:**
```yaml
brand_imagery:
  photography:
    style: "[candid/staged/editorial/documentary]"
    lighting: "[natural/studio/dramatic/soft]"
    subjects: "[people/product/landscape/abstract]"
    color_treatment: "[natural/desaturated/high-contrast/filtered]"
    composition: "[rule-of-thirds/centered/dynamic/minimal]"
    diversity: "Reflect target audience diversity"

  illustration:
    style: "[flat/3D/hand-drawn/geometric/abstract]"
    color_palette: "Match brand color system"
    line_weight: "[thin/medium/thick]"
    complexity: "[simple/moderate/detailed]"

  iconography:
    style: "[outline/filled/duotone]"
    stroke_width: "[1px/1.5px/2px]"
    corner_style: "[rounded/sharp]"
    grid: "[24x24/20x20/16x16]"
    consistency: "All icons from same set or drawn to same spec"
```

### 1.5 Voice and Tone
How the brand speaks (visual implications).

```yaml
brand_voice:
  personality_traits: ["[trait 1]", "[trait 2]", "[trait 3]"]
  tone_spectrum:
    formal: "[1-10 scale]"
    playful: "[1-10 scale]"
    technical: "[1-10 scale]"
    warm: "[1-10 scale]"
  visual_implications:
    formal_voice: "Serif fonts, muted colors, generous whitespace"
    playful_voice: "Rounded fonts, bright colors, illustrations, animation"
    technical_voice: "Monospace elements, data-centric, structured layouts"
    warm_voice: "Soft colors, photography of people, organic shapes"
```

### 1.6 Motion
How the brand moves (animation and transitions).

```yaml
brand_motion:
  principles:
    - "[e.g., Purposeful — every motion has a reason]"
    - "[e.g., Natural — follows real-world physics]"
    - "[e.g., Quick — respects user's time]"
  timing:
    instant: "0ms (state changes with no transition)"
    fast: "100-150ms (micro-interactions, hovers)"
    normal: "200-300ms (reveals, transitions)"
    slow: "400-500ms (page transitions, complex reveals)"
    max: "Never exceed 700ms for any UI animation"
  easing:
    default: "cubic-bezier(0.4, 0, 0.2, 1)"  # Material standard
    enter: "cubic-bezier(0, 0, 0.2, 1)"       # Decelerate
    exit: "cubic-bezier(0.4, 0, 1, 1)"        # Accelerate
    bounce: "cubic-bezier(0.34, 1.56, 0.64, 1)" # Playful overshoot
  accessibility: "All motion must respect prefers-reduced-motion"
```

---

## 2. Brand Architecture Models

### 2.1 Monolithic (Branded House)
**Structure**: One master brand for all products and services.
**Example**: Google (Google Maps, Google Drive, Google Docs)
**Visual**: Same logo, color system, typography across all products.
```yaml
monolithic:
  advantages: ["Strong brand recognition", "Efficient marketing", "Clear association"]
  disadvantages: ["Risk of brand dilution", "One product failure affects all", "Limited flexibility"]
  design_approach: "One unified design system, product differentiation through icons and labels only"
  token_strategy: "Single token set with product-specific accent colors"
```

### 2.2 Endorsed
**Structure**: Sub-brands with visible parent brand endorsement.
**Example**: Marriott (Courtyard by Marriott, Ritz-Carlton by Marriott)
**Visual**: Sub-brands have own identity but parent brand is visible.
```yaml
endorsed:
  advantages: ["Sub-brand flexibility", "Parent brand credibility", "Targeted marketing"]
  disadvantages: ["Complex brand management", "Balance tension", "Higher design costs"]
  design_approach: "Shared foundations (grid, base tokens) with sub-brand variations in color, typography, imagery"
  token_strategy: "Shared global tokens, unique alias tokens per sub-brand"
```

### 2.3 Pluralistic (House of Brands)
**Structure**: Independent brands with no visible connection.
**Example**: Procter & Gamble (Tide, Gillette, Old Spice)
**Visual**: Completely separate visual identities.
```yaml
pluralistic:
  advantages: ["Brand targeting precision", "Risk isolation", "M&A flexibility"]
  disadvantages: ["No cross-brand leverage", "Higher costs", "No halo effect"]
  design_approach: "Separate design systems per brand, shared infrastructure only"
  token_strategy: "Completely separate token sets, may share technical framework"
```

### 2.4 Hybrid
**Structure**: Mix of approaches depending on the product/service.
**Example**: Amazon (Amazon brand for core, separate for Twitch, Ring, Audible)
**Visual**: Some products branded, some independent.
```yaml
hybrid:
  advantages: ["Strategic flexibility", "Best of all models", "Adaptive"]
  disadvantages: ["Most complex to manage", "Requires clear governance", "Confusion risk"]
  design_approach: "Core design system with extension points, independent systems where needed"
  token_strategy: "Shared foundation layer, brand-specific layers, independence where required"
```

---

## 3. Brand Consistency vs. Flexibility

### 3.1 The Consistency-Flexibility Spectrum
```
Rigid Consistency ◄────────────────────────► Full Flexibility
  (One look everywhere)                    (Every touchpoint unique)

  Optimal zone: 70% consistent, 30% flexible
```

### 3.2 What Must Be Consistent (The "Lock")
- Logo usage and clear space
- Primary brand colors (exact hex values)
- Primary typography (same fonts)
- Core component patterns (button, card, input base styles)
- Tone of voice
- Accessibility standards

### 3.3 What Can Flex (The "Range")
- Secondary/accent colors (within approved palette)
- Photography/illustration style (within guidelines)
- Layout and composition (creative freedom)
- Motion and animation (within timing guidelines)
- Dark mode / theme variations
- Campaign-specific treatments
- Platform-specific adaptations

### 3.4 Flexibility Framework
```yaml
flexibility_tiers:
  tier_1_locked:
    elements: ["logo", "primary colors", "primary font", "core voice"]
    who_can_change: "Brand team only, with governance approval"
    change_frequency: "Major rebrand only (years)"

  tier_2_guided:
    elements: ["secondary colors", "component styles", "imagery direction", "layouts"]
    who_can_change: "Design team within guidelines"
    change_frequency: "Per project, within system"

  tier_3_flexible:
    elements: ["campaign visuals", "social media", "seasonal themes", "promotional"]
    who_can_change: "Any designer following brand principles"
    change_frequency: "As needed"
```

---

## 4. Co-Branding and Brand Partnership Guidelines

### 4.1 Co-Branding Visual Rules
```yaml
co_branding:
  logo_placement:
    - "Equal size when equal partnership"
    - "Left/top position for primary brand (in LTR cultures)"
    - "Separator element between logos (line, 'x', '+', or space)"
    - "Minimum clear space maintained for both logos"

  color_resolution:
    option_1: "Each brand keeps its colors in its designated areas"
    option_2: "Neutral palette with both accent colors"
    option_3: "New combined palette (for deep partnerships)"

  typography_resolution:
    option_1: "Primary brand's typography throughout"
    option_2: "Each brand's font in its designated areas"
    option_3: "Neutral third font (for campaigns)"

  hierarchy: "Establish whose brand leads before design begins"
```

### 4.2 Partnership Levels
```yaml
partnership_design_levels:
  mention: "Partner logo in footer or 'partners' section only"
  collaboration: "Co-branded header, shared color accents, both logos"
  deep_integration: "Custom combined identity, unique to the partnership"
  white_label: "Partner's brand fully replaced with client's brand"
```

---

## 5. Brand Extension Principles

### 5.1 Extension Assessment
Before extending a brand into a new space:
```yaml
extension_assessment:
  questions:
    - "Does the new space align with brand values?"
    - "Will the target audience accept this extension?"
    - "Does the brand have permission to play here?"
    - "Will this strengthen or dilute the core brand?"
    - "What visual elements transfer and what needs adapting?"
  scoring:
    brand_fit: "[1-10]"
    audience_overlap: "[1-10]"
    competitive_gap: "[1-10]"
    visual_transferability: "[1-10]"
    risk_level: "[low/medium/high]"
  threshold: "Total score > 30 to proceed"
```

### 5.2 Extension Design Strategy
```yaml
extension_strategy:
  maintain: ["Logo", "Primary color", "Typography", "Voice"]
  adapt: ["Secondary colors", "Imagery", "Component density", "Motion"]
  create_new: ["Category-specific patterns", "Audience-specific treatments", "Platform-specific elements"]
```

---

## 6. Sub-Brand Creation Methodology

### 6.1 Sub-Brand Design Process
```
1. Define sub-brand positioning (how it relates to parent)
2. Determine architecture model (endorsed, independent, hybrid)
3. Inherit parent brand foundations (what carries over)
4. Define differentiation points (what's unique)
5. Design unique elements (color shift, typography variation, icon style)
6. Create sub-brand token set (extending parent tokens)
7. Document relationship rules (when parent appears, how)
8. Test recognition (does it feel related but distinct?)
```

### 6.2 Sub-Brand Token Inheritance
```json
{
  "parent_brand": {
    "color.primary": "#1E40AF",
    "typography.heading": "Inter",
    "spacing.base": "4px",
    "borderRadius.md": "6px"
  },
  "sub_brand_a": {
    "_extends": "parent_brand",
    "color.primary": "#7C3AED",
    "color.accent": "#F59E0B",
    "_inherits": ["typography", "spacing", "borderRadius"]
  },
  "sub_brand_b": {
    "_extends": "parent_brand",
    "color.primary": "#059669",
    "typography.heading": "Outfit",
    "_inherits": ["spacing", "borderRadius"]
  }
}
```

---

## 7. Brand Audit Checklist

### 7.1 Visual Consistency Audit
```yaml
brand_audit:
  logo:
    - "Logo used correctly on all platforms"
    - "Clear space maintained"
    - "Correct versions used (dark/light backgrounds)"
    - "No unauthorized modifications"
    - "Favicon and app icons are current"

  color:
    - "Primary colors match brand specification (exact hex)"
    - "Color usage ratios are appropriate"
    - "No off-brand colors introduced"
    - "Dark mode/theme colors are on-brand"
    - "Semantic colors (error, success) are consistent"

  typography:
    - "Correct fonts loaded and rendered"
    - "Type scale is consistent"
    - "Font weights match specifications"
    - "Fallback fonts are appropriate"
    - "No unauthorized fonts"

  imagery:
    - "Photography style is consistent"
    - "Illustration style matches guidelines"
    - "Icons are from approved set"
    - "Image quality meets standards"
    - "Diversity and representation are appropriate"

  layout:
    - "Grid system is followed"
    - "Spacing is consistent with token scale"
    - "Responsive behavior is correct"
    - "Component usage follows patterns"

  tone_and_voice:
    - "Copy tone matches brand personality"
    - "Error messages are on-voice"
    - "CTA language is consistent"
    - "Technical content is appropriately toned"

  motion:
    - "Animation timing matches brand specs"
    - "Easing curves are consistent"
    - "No gratuitous animation"
    - "prefers-reduced-motion respected"

  accessibility:
    - "WCAG AA contrast ratios met"
    - "Focus states visible"
    - "Screen reader experience is coherent"
    - "Touch targets meet minimums"
```

### 7.2 Audit Scoring
```yaml
audit_scoring:
  per_category: "Score 0-10 (10 = perfect adherence)"
  overall: "Weighted average across categories"
  weights:
    logo: 1.5
    color: 1.5
    typography: 1.2
    imagery: 1.0
    layout: 1.0
    tone_and_voice: 0.8
    motion: 0.5
    accessibility: 1.5
  thresholds:
    excellent: ">= 9.0"
    good: ">= 7.5"
    needs_improvement: ">= 5.0"
    critical: "< 5.0"
```

---

## 8. Brand Guidelines Document Structure

### 8.1 Recommended Structure
```
Brand Guidelines
├── 1. Brand Overview
│   ├── Mission and Vision
│   ├── Brand Values
│   ├── Brand Personality
│   └── Target Audience
├── 2. Logo
│   ├── Primary Logo
│   ├── Logo Variations
│   ├── Clear Space and Minimum Size
│   ├── Color Versions
│   ├── Incorrect Usage
│   └── File Downloads
├── 3. Color
│   ├── Primary Palette
│   ├── Secondary Palette
│   ├── Semantic Colors
│   ├── Color Usage Guidelines
│   ├── Accessibility (contrast ratios)
│   └── Dark Mode Palette
├── 4. Typography
│   ├── Font Families
│   ├── Type Scale
│   ├── Font Weights and Styles
│   ├── Line Height and Spacing
│   ├── Usage Guidelines
│   └── Font Downloads / Loading
├── 5. Imagery
│   ├── Photography Style
│   ├── Illustration Style
│   ├── Iconography
│   ├── Do's and Don'ts
│   └── Asset Sources
├── 6. Voice and Tone
│   ├── Brand Personality in Writing
│   ├── Tone by Context (marketing, support, error)
│   ├── Vocabulary (preferred terms, avoided terms)
│   └── Examples
├── 7. Components (if applicable)
│   ├── Buttons
│   ├── Cards
│   ├── Forms
│   ├── Navigation
│   └── [Additional components]
├── 8. Layouts
│   ├── Grid System
│   ├── Page Templates
│   ├── Responsive Behavior
│   └── Spacing System
├── 9. Motion
│   ├── Animation Principles
│   ├── Timing and Easing
│   ├── Interaction Patterns
│   └── Accessibility
└── 10. Templates and Downloads
    ├── Design File Templates
    ├── Presentation Templates
    ├── Social Media Templates
    └── Email Templates
```

---

## Integration Points
- **STYLE_ROUTER.md** — Brand constraints influence style selection
- **design_language_knowledge.md** — Brand system is the foundation of design language
- **vibe_design_workflow_knowledge.md** — Brand alignment in Phase 1-2
- **visual_style_library_knowledge.md** — Styles are selected to match brand personality
- **crypto_audience_intelligence_knowledge.md** — Crypto brand considerations
