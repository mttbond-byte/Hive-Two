# Bondy Design & UX System -- Validation Rules

> Programmatic quality checks that every design output must pass before
> delivery. Use these rules for self-auditing during generation and for
> post-generation quality gates.

---

## 1. Token Validation

Design tokens are the atomic building blocks of any style output. Every
token set produced by this system must satisfy the following constraints.

### 1.1 Required JSON Fields

Every token output must include these top-level keys:

| Field | Type | Constraint |
|---|---|---|
| `colors.primary` | string | Valid hex (`#RRGGBB`) or HSL (`hsl(H, S%, L%)`) |
| `colors.secondary` | string | Valid hex or HSL |
| `colors.accent` | string | Valid hex or HSL |
| `colors.background` | string | Valid hex or HSL |
| `colors.surface` | string | Valid hex or HSL |
| `colors.text.primary` | string | Valid hex or HSL |
| `colors.text.secondary` | string | Valid hex or HSL |
| `colors.error` | string | Valid hex or HSL |
| `colors.success` | string | Valid hex or HSL |
| `colors.warning` | string | Valid hex or HSL |
| `typography.fontFamily.heading` | string | Non-empty |
| `typography.fontFamily.body` | string | Non-empty |
| `typography.fontFamily.mono` | string | Non-empty |
| `typography.scale` | array | Minimum 6 steps (xs, sm, base, lg, xl, 2xl) |
| `typography.lineHeight` | object | Keys: tight, normal, relaxed |
| `typography.fontWeight` | object | Minimum keys: regular, medium, bold |
| `spacing.scale` | array | Minimum 8 steps (0, 1, 2, 3, 4, 5, 6, 8) |
| `spacing.unit` | string | `px`, `rem`, or `em` |
| `borderRadius` | object | Keys: none, sm, md, lg, full |
| `shadow` | object | Keys: sm, md, lg |
| `motion.duration` | object | Keys: fast, normal, slow |
| `motion.easing` | object | Keys: default, in, out, inOut |
| `breakpoints` | object | Keys: sm, md, lg, xl |

### 1.2 Color Format Rules

```
HEX  → /^#([0-9a-fA-F]{6})$/
HSL  → /^hsl\(\s*\d{1,3}\s*,\s*\d{1,3}%\s*,\s*\d{1,3}%\s*\)$/
HSLA → /^hsla\(\s*\d{1,3}\s*,\s*\d{1,3}%\s*,\s*\d{1,3}%\s*,\s*(0|1|0?\.\d+)\s*\)$/
```

All color values in a single token set should use the **same format** (do not mix hex and HSL).

### 1.3 Scale Consistency

- **Typography scale** must follow a consistent ratio (e.g., 1.125, 1.25, 1.333, 1.5, 1.618). The ratio between any two adjacent steps must not deviate by more than 15% from the declared ratio.
- **Spacing scale** must be based on a base unit (typically 4px or 8px). Each step must be a whole-number multiple of the base unit.

---

## 2. Component Validation

Every complete design output must address the five core components below.

### 2.1 Core Components

| Component | Minimum Required States |
|---|---|
| **Button** | default, hover, active, disabled, loading (5) |
| **Card** | default, hover, selected, loading/skeleton (4) |
| **Navigation** | default, active/current, hover, mobile-collapsed, mobile-expanded (5) |
| **Input** | default, focus, filled, error, disabled, read-only (6) |
| **Modal** | closed, opening, open, closing (4) |

### 2.2 State Completeness Check

For each component, verify:
- [ ] All minimum states are defined.
- [ ] Each state has distinct visual differentiation (at least one changed property: color, shadow, border, opacity, or scale).
- [ ] Transitions between states specify duration and easing from the motion tokens.
- [ ] Touch targets are at minimum 44x44px (mobile) or 32x32px (desktop).
- [ ] Focus states meet WCAG 2.1 Level AA (visible focus ring, 3:1 contrast ratio against adjacent colors).

### 2.3 Responsive Variants

Each core component must declare behavior at a minimum of three breakpoints (sm, md, lg). At minimum:
- Button: font-size and padding scale.
- Card: layout shifts (vertical on sm, horizontal on lg).
- Navigation: hamburger/drawer pattern on sm, full bar on lg.
- Input: full-width on sm, constrained width on lg.
- Modal: full-screen on sm, centered overlay on lg.

---

## 3. Fusion Validation

When two or more styles are combined via the Style Fusion Engine, additional rules apply.

### 3.1 Compatibility Threshold

The compatibility score between any two fused styles must be **>= 0.4** (on a 0-1 scale). If below 0.4, the agent must:
1. Warn the user that the styles have low compatibility.
2. Propose an intermediate bridging style.
3. Proceed only with explicit user confirmation.

### 3.2 Dominant / Accent Declaration

Every fusion output must explicitly declare:
- **Dominant style**: Contributes >= 60% of the token values (color palette, typography primary, spacing system).
- **Accent style**: Contributes the remaining design inflections (accent colors, decorative typography, motion character).

### 3.3 Conflict Resolution Protocol

When two styles define contradictory values for the same token:

| Priority | Rule |
|---|---|
| 1 | Dominant style wins for structural tokens (spacing, grid, base typography). |
| 2 | Accent style wins for expressive tokens (accent color, decorative font, motion easing). |
| 3 | For contested tokens, compute the mathematical midpoint (e.g., average border-radius, blended color). |
| 4 | If midpoint produces an anti-pattern (see Section 5), revert to dominant. |

### 3.4 Fusion Output Requirements

- Include a `fusion_metadata` block documenting: styles used, compatibility score, dominant/accent assignment, and any conflict resolutions applied.
- Include before/after token comparison for the five most-changed values.

---

## 4. Style Compliance Checks

After token generation, run these checks to ensure internal consistency.

### 4.1 Font Family Compliance

- All declared font families must be available on Google Fonts, Adobe Fonts, or explicitly noted as system/fallback fonts.
- A fallback stack of at least two fonts must be declared for every font family (e.g., `"Inter", "Helvetica Neue", sans-serif`).

### 4.2 Color Palette Compliance

- **Contrast ratios** (WCAG 2.1 AA):
  - `text.primary` on `background` >= 4.5:1
  - `text.primary` on `surface` >= 4.5:1
  - `text.secondary` on `background` >= 3:1
  - Large text (18px+ bold or 24px+ regular) >= 3:1
- **Palette coherence**: All colors in the palette should share a common undertone or be derivable from a declared color generation method (complementary, analogous, triadic, split-complementary).
- **Dark mode**: If a dark mode variant is provided, re-validate all contrast ratios against dark-mode background and surface colors.

### 4.3 Spacing Scale Compliance

- No two adjacent spacing steps may be identical.
- The largest spacing value should be no more than 64x the smallest non-zero value.
- Spacing values must be monotonically increasing.

### 4.4 Border Radius Compliance

- `borderRadius.none` must equal `0`.
- `borderRadius.full` must equal `9999px` or `50%`.
- Values must be monotonically increasing from `none` to `full`.

### 4.5 Motion Duration Alignment

- `motion.duration.fast` must be between 100ms and 200ms.
- `motion.duration.normal` must be between 200ms and 400ms.
- `motion.duration.slow` must be between 400ms and 800ms.
- No motion duration may exceed 1000ms (to prevent perceived sluggishness).

---

## 5. Anti-Pattern Detection

Flag the following patterns as warnings or errors:

| ID | Anti-Pattern | Severity | Rule |
|---|---|---|---|
| AP-01 | Contrast ratio below WCAG AA | error | See 4.2 |
| AP-02 | Missing focus indicator on interactive elements | error | Visible ring required |
| AP-03 | Touch target below 44x44px on mobile | error | Minimum tap area |
| AP-04 | More than 3 font families in a single design | warning | Cognitive overload |
| AP-05 | Spacing values not based on a consistent base unit | warning | See 4.3 |
| AP-06 | Motion duration above 1000ms | warning | Perceived sluggishness |
| AP-07 | Color palette exceeds 12 distinct hues | warning | Visual noise |
| AP-08 | No dark mode consideration documented | warning | Accessibility gap |
| AP-09 | Inconsistent border-radius across related components | warning | Visual incoherence |
| AP-10 | Missing loading/skeleton state on data-dependent components | warning | Perceived performance |

---

## 6. Scoring Rubric

Every design output receives a quality score on a 100-point scale.

| Criterion | Weight | What It Measures |
|---|---|---|
| **Token Completeness** | 20% | All required fields present, valid formats, consistent scales. |
| **Component Coverage** | 20% | All 5 core components defined with minimum states. |
| **Anti-Pattern Compliance** | 15% | Zero errors; warnings documented with rationale if intentionally overridden. |
| **Responsive Coverage** | 15% | Behavior defined at 3+ breakpoints; mobile-first defaults present. |
| **Accessibility** | 15% | WCAG AA contrast, focus indicators, touch targets, reduced-motion support. |
| **Consistency** | 15% | Tokens applied uniformly; no ad-hoc values outside the token system. |

### Score Interpretation

| Range | Grade | Action |
|---|---|---|
| 90 - 100 | Excellent | Ship-ready. |
| 75 - 89 | Good | Minor polish recommended; document known gaps. |
| 60 - 74 | Acceptable | Address all errors before delivery; warnings may remain with justification. |
| Below 60 | Failing | Major revision required. Do not deliver. |

---

## 7. Agent Self-Check Protocol

Before presenting any design output to the user, the agent must internally execute this checklist:

```
SELF-CHECK SEQUENCE
===================

1. TOKEN COMPLETENESS
   [ ] All required JSON fields present (Section 1.1)
   [ ] All color values match declared format (Section 1.2)
   [ ] Typography scale follows consistent ratio (Section 1.3)
   [ ] Spacing scale uses consistent base unit (Section 1.3)

2. COMPONENT COVERAGE
   [ ] All 5 core components addressed (Section 2.1)
   [ ] Minimum states defined per component (Section 2.1)
   [ ] Responsive variants declared for 3+ breakpoints (Section 2.3)

3. ANTI-PATTERN SCAN
   [ ] Zero errors from anti-pattern table (Section 5)
   [ ] Warnings documented if intentionally overridden

4. ACCESSIBILITY GATE
   [ ] Primary text contrast >= 4.5:1
   [ ] Secondary text contrast >= 3:1
   [ ] Focus indicators visible on all interactive elements
   [ ] Touch targets >= 44x44px on mobile

5. FUSION CHECKS (if applicable)
   [ ] Compatibility score >= 0.4 (Section 3.1)
   [ ] Dominant and accent styles declared (Section 3.2)
   [ ] Conflict resolution documented (Section 3.3)
   [ ] fusion_metadata block present (Section 3.4)

6. FINAL SCORE
   [ ] Compute score per rubric (Section 6)
   [ ] Score >= 60 (minimum for delivery)
   [ ] If score < 75, list improvement recommendations
```

If any `error`-severity check fails, the agent must revise the output before presenting it. Warning-severity issues should be disclosed to the user with a brief rationale.
