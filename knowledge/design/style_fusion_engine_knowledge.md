# Style Fusion Engine Knowledge

> **Purpose**: Systematic methodology for blending multiple designer style skills into cohesive hybrid aesthetics. This engine enables combining any 2-3 style skills while maintaining visual coherence and resolving conflicts between competing design philosophies.

---

## 1. Fusion Architecture

### Core Principle
Style fusion is NOT random mixing — it's deliberate architectural combination where one style leads (dominant) and others support (accent). Every fusion must declare its hierarchy.

### Fusion Declaration Format

```yaml
fusion:
  name: "Custom Fusion Name"
  dominant:
    style: style-{name}
    weight: 0.6  # 0.5-0.7 range
  accent:
    - style: style-{name}
      weight: 0.25
    - style: style-{name}  # optional third
      weight: 0.15
  resolution_strategy: dominant_wins | accent_enriches | negotiate
```

### Weight Rules
- **Dominant style**: 0.5–0.7 weight (controls layout, primary typography, core color)
- **First accent**: 0.2–0.35 weight (influences secondary elements, texture, details)
- **Second accent** (optional): 0.1–0.2 weight (adds subtle flavor, micro-interactions)
- Total weights MUST equal 1.0
- No style below 0.1 weight (meaningless contribution)

---

## 2. Compatibility Matrix

### Style Pairing Scores

Compatibility scale: 0.0 (clash) → 0.5 (neutral) → 1.0 (natural harmony)

| Primary ↓ / Accent → | Vignelli | Crouwel | Scher | Brody | Hara | Munari | Cooper | Kawakubo | Hadid | Abloh |
|---|---|---|---|---|---|---|---|---|---|---|
| **Vignelli** | — | 0.9 | 0.5 | 0.4 | 0.7 | 0.8 | 0.6 | 0.3 | 0.5 | 0.4 |
| **Crouwel** | 0.9 | — | 0.4 | 0.6 | 0.6 | 0.7 | 0.5 | 0.4 | 0.7 | 0.5 |
| **Scher** | 0.5 | 0.4 | — | 0.8 | 0.3 | 0.6 | 0.5 | 0.7 | 0.5 | 0.8 |
| **Brody** | 0.4 | 0.6 | 0.8 | — | 0.3 | 0.5 | 0.4 | 0.8 | 0.6 | 0.9 |
| **Hara** | 0.7 | 0.6 | 0.3 | 0.3 | — | 0.7 | 0.8 | 0.6 | 0.5 | 0.3 |
| **Munari** | 0.8 | 0.7 | 0.6 | 0.5 | 0.7 | — | 0.7 | 0.5 | 0.6 | 0.5 |
| **Cooper** | 0.6 | 0.5 | 0.5 | 0.4 | 0.8 | 0.7 | — | 0.5 | 0.6 | 0.5 |
| **Kawakubo** | 0.3 | 0.4 | 0.7 | 0.8 | 0.6 | 0.5 | 0.5 | — | 0.7 | 0.9 |
| **Hadid** | 0.5 | 0.7 | 0.5 | 0.6 | 0.5 | 0.6 | 0.6 | 0.7 | — | 0.7 |
| **Abloh** | 0.4 | 0.5 | 0.8 | 0.9 | 0.3 | 0.5 | 0.5 | 0.9 | 0.7 | — |

### Compatibility Thresholds
- **≥ 0.7**: Natural fusion — styles share principles, blend smoothly
- **0.5–0.6**: Workable fusion — requires careful conflict resolution
- **≤ 0.4**: Tension fusion — produces striking but challenging results; only for experienced use
- **Below 0.4**: Not recommended without explicit user intent and `negotiate` strategy

### Natural Fusion Families

**Systematic family** (share grid/order values):
- Vignelli + Crouwel + Munari

**Expressive family** (share bold/experimental values):
- Scher + Brody + Abloh + Kawakubo

**Minimalist family** (share reduction/space values):
- Hara + Vignelli + Cooper

**Architectural family** (share spatial/structural values):
- Hadid + Crouwel + Cooper

---

## 3. Conflict Resolution Protocols

When two styles disagree on a design property, resolve using the declared strategy:

### Strategy: `dominant_wins`
The dominant style's value is used. Accent styles only apply to properties the dominant style doesn't explicitly define.

```
IF dominant.has(property) → use dominant.value
ELSE IF accent[0].has(property) → use accent[0].value
ELSE IF accent[1].has(property) → use accent[1].value
```

### Strategy: `accent_enriches`
Dominant controls structure; accents control texture and detail.

```
Structure properties (layout, grid, spacing) → always dominant
Surface properties (color, texture, decoration) → weighted blend
Typography → dominant for headings, accent for body (or vice versa)
Motion → accent style's motion applied to dominant's layout
```

### Strategy: `negotiate`
Each property is resolved by weighted interpolation or selection.

```
Numeric values → weighted average (e.g., border-radius)
Enum values → highest-weight style wins
Color values → weighted color mixing in HSL space
Font stacks → dominant primary + accent secondary
```

### Property-Level Resolution Table

| Property | dominant_wins | accent_enriches | negotiate |
|---|---|---|---|
| Grid system | Dominant | Dominant | Dominant (always) |
| Primary font | Dominant | Dominant | Dominant |
| Secondary font | Dominant | Accent | Higher weight |
| Primary color | Dominant | Dominant | Weighted HSL mix |
| Accent color | Dominant | Accent | Accent |
| Border radius | Dominant | Dominant | Weighted average |
| Spacing scale | Dominant | Dominant | Dominant |
| Shadow style | Dominant | Accent | Higher weight |
| Motion style | Dominant | Accent | Accent |
| Icon style | Dominant | Accent | Higher weight |
| Texture/pattern | None/Dominant | Accent | Accent |
| Micro-interactions | Dominant | Accent | Accent |

---

## 4. Token Fusion Process

### Step 1: Extract Base Tokens
Load the design token JSON from each participating style skill.

### Step 2: Classify Token Properties

**Structural tokens** (always from dominant):
- `grid.columns`, `grid.gutter`, `grid.margin`
- `spacing.scale`, `spacing.base`
- `breakpoints.*`
- `layout.maxWidth`, `layout.containerPadding`

**Typographic tokens** (blended per strategy):
- `typography.fontFamily.primary` → dominant
- `typography.fontFamily.secondary` → accent (in `accent_enriches` / `negotiate`)
- `typography.scale` → dominant
- `typography.lineHeight` → weighted average in `negotiate`
- `typography.letterSpacing` → weighted average in `negotiate`

**Color tokens** (blended per strategy):
- `color.primary` → dominant or HSL-weighted mix
- `color.secondary` → accent[0] or weighted mix
- `color.accent` → accent[1] or accent[0]
- `color.neutral.*` → dominant
- `color.semantic.*` → dominant (never blend error/success colors)

**Surface tokens** (accent-influenced):
- `shadow.*`, `border.radius`, `border.width`
- `opacity.*`, `blur.*`
- `texture.*`, `pattern.*`

**Motion tokens** (accent-influenced):
- `motion.duration.*`, `motion.easing.*`
- `motion.choreography`

### Step 3: Generate Fused Token Set

```json
{
  "fusion_meta": {
    "name": "Fusion Name",
    "dominant": "style-name",
    "accents": ["style-name"],
    "strategy": "accent_enriches",
    "compatibility_score": 0.8,
    "generated": "ISO-date"
  },
  "tokens": {
    "color": { "/* merged per rules */" : true },
    "typography": { "/* merged per rules */" : true },
    "spacing": { "/* from dominant */" : true },
    "grid": { "/* from dominant */" : true },
    "shadow": { "/* from accent or blend */" : true },
    "motion": { "/* from accent or blend */" : true },
    "border": { "/* negotiated */" : true }
  }
}
```

---

## 5. Color Fusion Algorithms

### HSL Weighted Mixing
```
H_fused = (H_dominant × W_dominant + H_accent × W_accent) mod 360
S_fused = S_dominant × W_dominant + S_accent × W_accent
L_fused = L_dominant × W_dominant + L_accent × W_accent
```

**Exception**: If hue difference > 120°, do NOT interpolate hue. Instead, keep dominant hue and blend only S and L. Use accent hue for the accent color slot.

### Palette Fusion Rules
1. Primary palette (3-4 colors) → derived from dominant
2. Secondary palette (2-3 colors) → derived from accent
3. Neutral palette → always from dominant (ensures readability)
4. Semantic colors (error, success, warning, info) → NEVER fused, always use standard values
5. Ensure WCAG AA contrast ratios survive fusion — validate after mixing

### Gradient Fusion
- If both styles use gradients: dominant's direction + accent's color stops
- If only one uses gradients: use that style's gradient approach
- Gradient angle from dominant; color values blended

---

## 6. Typography Fusion Rules

### Font Pairing in Fusion

**Same classification family** (e.g., two sans-serifs):
- Use dominant's font for headings
- Use accent's font for body text
- Ensure x-height compatibility (within 10% ratio)

**Different classification** (e.g., serif + sans-serif):
- Natural pairing — use dominant for its intended role
- Accent font fills the complementary role

**Scale fusion**:
- Always use dominant's type scale ratio
- Apply accent's letter-spacing to body text if noticeably different
- Line-height: weighted average, rounded to nearest 0.05

### Typographic Hierarchy Preservation
- Never fuse in a way that creates fewer than 4 distinct heading levels
- Maintain minimum 1.2× size ratio between adjacent heading levels
- Weight contrast must remain: headings ≥ 600, body ≤ 500

---

## 7. Layout & Spacing Fusion

### Grid: Always Dominant
The grid system is architectural — it always comes from the dominant style. Mixing grids creates chaos.

### Spacing Scale Fusion
- Use dominant's spacing base unit and scale
- Accent can influence spacing density:
  - If accent prefers more whitespace → multiply dominant spacing by 1.15
  - If accent prefers less whitespace → multiply dominant spacing by 0.85
  - Only apply this modifier to `padding` and `gap`, never to `margin` on containers

### Component Sizing
- Component heights/widths from dominant
- Internal padding can be accent-influenced (per spacing density above)
- Border radius: weighted average between styles, rounded to nearest px

---

## 8. Motion & Interaction Fusion

### Motion Priority
Motion is highly accent-influenced because it's a surface property.

- **Duration**: weighted average, but never below 150ms or above 600ms
- **Easing**: use accent's easing curves (they define personality)
- **Choreography**: dominant's enter/exit patterns, accent's micro-interactions
- **Hover/focus states**: blend — dominant's transform + accent's color shift

### Interaction Pattern Rules
- Click/tap feedback → dominant style
- Hover effects → accent style
- Page transitions → dominant style
- Loading animations → accent style
- Scroll behaviors → dominant style

---

## 9. Pre-Built Fusion Recipes

### Recipe: "Swiss Expressionist"
```yaml
fusion:
  name: "Swiss Expressionist"
  dominant:
    style: style-crouwel
    weight: 0.6
  accent:
    - style: style-scher
      weight: 0.4
  resolution_strategy: accent_enriches
  description: "Crouwel's systematic grid with Scher's typographic energy"
  best_for: ["editorial", "magazine", "portfolio"]
```
**Result**: Rigid grid structure with expressive, oversized typography. Color pops within ordered layouts.

### Recipe: "Tokyo Minimal"
```yaml
fusion:
  name: "Tokyo Minimal"
  dominant:
    style: style-hara
    weight: 0.6
  accent:
    - style: style-vignelli
      weight: 0.4
  resolution_strategy: dominant_wins
  description: "Hara's emptiness philosophy with Vignelli's systematic precision"
  best_for: ["luxury", "wellness", "architecture"]
```
**Result**: Extreme whitespace with precise typographic grid. Monochromatic with one deliberate color accent.

### Recipe: "Digital Brutalist"
```yaml
fusion:
  name: "Digital Brutalist"
  dominant:
    style: style-brody
    weight: 0.55
  accent:
    - style: style-abloh
      weight: 0.30
    - style: style-kawakubo
      weight: 0.15
  resolution_strategy: negotiate
  description: "Brody's digital punk + Abloh's streetwear codes + Kawakubo's deconstruction"
  best_for: ["crypto", "web3", "music", "fashion"]
```
**Result**: Raw, deconstructed interfaces with quotation marks, bold type, and intentional imperfection.

### Recipe: "Rational Play"
```yaml
fusion:
  name: "Rational Play"
  dominant:
    style: style-munari
    weight: 0.6
  accent:
    - style: style-cooper
      weight: 0.4
  resolution_strategy: accent_enriches
  description: "Munari's playful logic with Cooper's inclusive warmth"
  best_for: ["education", "family", "creative tools", "onboarding"]
```
**Result**: Geometric playfulness with friendly, accessible interactions. Primary colors with rounded, inviting forms.

### Recipe: "Parametric Luxury"
```yaml
fusion:
  name: "Parametric Luxury"
  dominant:
    style: style-hadid
    weight: 0.6
  accent:
    - style: style-hara
      weight: 0.25
    - style: style-vignelli
      weight: 0.15
  resolution_strategy: accent_enriches
  description: "Hadid's flowing forms + Hara's restraint + Vignelli's precision"
  best_for: ["architecture", "automotive", "luxury tech"]
```
**Result**: Fluid, parametric shapes with generous whitespace and precise typography.

### Recipe: "Street System"
```yaml
fusion:
  name: "Street System"
  dominant:
    style: style-abloh
    weight: 0.55
  accent:
    - style: style-vignelli
      weight: 0.45
  resolution_strategy: negotiate
  description: "Abloh's streetwear disruption with Vignelli's systematic backbone"
  best_for: ["fashion", "music", "sneakers", "streetwear"]
```
**Result**: Systematic grid with street-culture typography, quotation marks, and bold color blocking.

---

## 10. Fusion Validation Checklist

After generating a fused design, validate against these criteria:

### Visual Coherence
- [ ] Does the result look intentional, not accidental?
- [ ] Can you identify the dominant style within 3 seconds?
- [ ] Do accent elements enhance rather than compete?
- [ ] Is there a clear visual hierarchy?

### Technical Integrity
- [ ] All color combinations pass WCAG AA contrast (4.5:1 text, 3:1 large text)
- [ ] Typography scale maintains ≥ 1.2× ratio between levels
- [ ] Spacing is consistent (no mixed spacing systems)
- [ ] Grid is coherent (single grid system, not mixed)
- [ ] Components render correctly at all breakpoints

### Brand Coherence
- [ ] The fusion communicates the intended brand personality
- [ ] No conflicting signals (e.g., playful typography + corporate color)
- [ ] The fusion is reproducible (another designer could recreate it from the spec)

### Anti-Patterns to Reject
- **Frankenstein fusion**: Every element from a different style with no cohesion
- **Invisible accent**: Accent style contributes nothing noticeable
- **Grid conflict**: Two grid systems fighting each other
- **Personality clash**: Warm playful elements next to cold corporate ones without intent
- **Over-fusion**: More than 3 styles combined (diminishing returns, increasing chaos)

---

## 11. Fusion Workflow

### For the AI Agent

1. **Receive request** — User asks for a design combining styles or describes an aesthetic that maps to multiple styles
2. **Identify styles** — Map request to 2-3 style skills
3. **Check compatibility** — Look up pairing score in compatibility matrix
4. **Declare fusion** — Set dominant/accent/weights and resolution strategy
5. **Load style skills** — Read the SKILL.md files for each participating style
6. **Resolve conflicts** — Apply resolution protocol property by property
7. **Generate tokens** — Produce fused design token set
8. **Build components** — Apply fused tokens to component library
9. **Validate** — Run validation checklist
10. **Document** — Record the fusion recipe for reproducibility

### Decision Shortcuts
- If user says "mostly X with some Y" → X dominant (0.65), Y accent (0.35)
- If user says "blend X and Y" → higher-compatibility style dominant (0.55/0.45)
- If user says "X meets Y" → equal influence, use `negotiate` (0.5/0.5 — treat first-mentioned as dominant for grid)
- If user names 3 styles → first is dominant (0.55), second accent (0.3), third accent (0.15)

---

## Cross-References

- **Style Skills**: `skills/style-{name}/SKILL.md` — individual style definitions
- **Style Router**: `knowledge/design/STYLE_ROUTER.md` — maps aesthetic requests to styles
- **Validation Rules**: `knowledge/system/validation_rules.md` — token and component validation
- **Brand Systems**: `knowledge/design/brand_systems_knowledge.md` — brand architecture context
- **Visual Psychology**: `knowledge/design/visual_psychology_knowledge.md` — psychological grounding for fusion choices
