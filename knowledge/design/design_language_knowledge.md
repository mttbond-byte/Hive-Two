# Design Language Knowledge

## Purpose
Defines the principles, architecture, and methodology for constructing and maintaining a coherent design language within the Bondy Design & UX System. A design language is the visual grammar that ensures consistency, scalability, and intent across all interfaces.

---

## 1. What Constitutes a Design Language

### 1.1 Visual Grammar
A design language is composed of three layers, mirroring natural language:

**Vocabulary (Elements)**
The individual, indivisible units of visual communication:
- Colors (primary, secondary, accent, neutral, semantic)
- Typography (font families, sizes, weights, styles)
- Spacing (the base unit and its scale)
- Icons (style, size, stroke weight)
- Shapes (border radius, aspect ratios)
- Shadows and elevation
- Motion (duration, easing, types)

**Syntax (Rules)**
The rules governing how elements combine:
- Color pairing rules (which colors can appear together)
- Typography hierarchy (which sizes/weights for which roles)
- Spacing relationships (component internal spacing vs. external)
- Layout grid rules (column count, gutter width, margin)
- Responsive behavior rules (what changes and what doesn't)
- Interaction patterns (how hover, focus, active states work)

**Semantics (Meaning)**
The meaning conveyed by combinations:
- Primary button = main action (high contrast, prominent)
- Destructive button = dangerous action (red, requires confirmation)
- Muted text = secondary information (lower contrast, smaller size)
- Card elevation = content grouping and hierarchy
- Empty state = no data with guidance on next steps

### 1.2 Component Vocabulary
Every design language defines a standard set of components:

```yaml
component_vocabulary:
  primitives:
    - text
    - icon
    - image
    - divider
    - spacer
    - badge
    - avatar
  controls:
    - button
    - link
    - input (text, number, password, email)
    - textarea
    - select
    - checkbox
    - radio
    - toggle
    - slider
    - date_picker
    - file_upload
  display:
    - card
    - list
    - table
    - grid
    - stat
    - progress_bar
    - tooltip
    - tag
  navigation:
    - top_nav
    - sidebar
    - tabs
    - breadcrumbs
    - pagination
    - mobile_nav
    - dropdown_menu
  feedback:
    - alert
    - toast
    - modal
    - dialog
    - skeleton
    - spinner
    - empty_state
    - error_page
  layout:
    - container
    - section
    - stack (vertical/horizontal)
    - columns
    - aside
    - header
    - footer
```

### 1.3 Composition Rules
How components combine into interfaces:
- **Hierarchy**: Every screen has one primary action, limited secondary actions
- **Density**: Consistent information density within a context (dashboard vs. marketing)
- **Rhythm**: Repetitive spacing creates visual rhythm (consistent card gaps, section spacing)
- **Alignment**: Everything aligns to the grid — nothing floats arbitrarily
- **Balance**: Visual weight is distributed intentionally (not accidentally)

---

## 2. Principles of Design Language Construction

### 2.1 Core Principles

**Consistency**
- Same visual treatment for same semantic meaning, everywhere
- A "primary button" looks identical on every page
- Deviations must be intentional and documented

**Composability**
- Small elements combine into larger elements predictably
- An icon + text + container = button (always the same way)
- Components are reusable without modification

**Scalability**
- The language works at 1 page and at 1,000 pages
- Adding a new component doesn't break existing ones
- Token-based system allows global changes from a single source

**Expressiveness**
- The language allows for sufficient variation within its constraints
- Not every page looks identical — but every page looks related
- "Unity, not uniformity"

**Accessibility**
- Accessibility is a constraint built into the language, not an afterthought
- Every component has accessible defaults
- Color contrast, keyboard navigation, screen reader support are built in

### 2.2 Construction Process
```
1. Define principles → What do we value?
2. Define tokens → What are our primitives?
3. Define components → How do primitives combine?
4. Define patterns → How do components compose?
5. Define pages → How do patterns create experiences?
6. Document everything → How do others use this language?
7. Iterate → How does the language evolve?
```

---

## 3. Consistency Frameworks — Atomic Design

### 3.1 Atoms
The smallest, indivisible design elements:
- Color swatches
- Typography styles (a specific font at a specific size/weight)
- Icons (individual)
- Spacing values
- Border styles
- Shadow values

**Atom characteristics:**
- Cannot be broken down further
- Have no meaning in isolation (a blue swatch means nothing alone)
- Are defined as design tokens
- Are reused extensively

### 3.2 Molecules
Simple combinations of atoms that form functional units:
- Input field = label (text atom) + input border (border atom) + placeholder (text atom)
- Button = background (color atom) + text (typography atom) + padding (spacing atom)
- Search bar = input (molecule) + button (molecule) + icon (atom)

**Molecule characteristics:**
- Have a single, clear purpose
- Are reusable across contexts
- Combine 2-5 atoms typically

### 3.3 Organisms
Complex combinations of molecules forming distinct sections:
- Navigation bar = logo (atom) + nav links (molecules) + search bar (molecule) + avatar (molecule)
- Card grid = multiple cards (molecules) + grid layout + pagination (molecule)
- Form section = heading (atom) + multiple inputs (molecules) + button (molecule)

**Organism characteristics:**
- Form recognizable interface sections
- May contain their own layout logic
- Are less reusable than molecules (more context-specific)

### 3.4 Templates
Page-level structures defining layout and content placement:
- Marketing page template = hero organism + features organism + testimonials organism + CTA organism
- Dashboard template = sidebar organism + header organism + content grid organism
- Article template = header organism + content body + sidebar organism + related content organism

**Template characteristics:**
- Define the skeleton of a page
- Show content structure without real content
- Are reused across similar page types

### 3.5 Pages
Templates populated with real content:
- The final, specific instance of a template
- Contains real data, images, text
- May reveal edge cases (long names, missing data, extreme values)

---

## 4. Design Token Architecture

### 4.1 Token Naming Conventions

**Three-tier naming system:**
```
Tier 1: Global tokens (raw values)
  color.blue.500: "#3B82F6"
  spacing.4: "1rem"
  fontSize.lg: "1.125rem"

Tier 2: Alias tokens (semantic meaning)
  color.primary: "{color.blue.500}"
  color.text.primary: "{color.neutral.900}"
  color.bg.page: "{color.white}"

Tier 3: Component tokens (specific usage)
  button.primary.bg: "{color.primary}"
  button.primary.text: "{color.white}"
  button.primary.borderRadius: "{borderRadius.md}"
  card.bg: "{color.bg.surface}"
  card.shadow: "{shadow.md}"
```

**Naming format:** `{category}.{property}.{variant}.{state}`
```
Examples:
  color.bg.primary.default
  color.bg.primary.hover
  color.text.body.default
  color.border.input.focus
  spacing.component.padding.sm
  typography.heading.h1.fontSize
```

### 4.2 Token Inheritance
```yaml
token_inheritance:
  global_tokens:
    description: "Raw values — colors, sizes, spacing as numbers"
    changes: "Rarely change once defined"
    examples: ["color.blue.500", "spacing.4", "fontSize.base"]

  alias_tokens:
    description: "Map global tokens to semantic roles"
    inherits_from: "global_tokens"
    changes: "Change when brand/style changes"
    examples: ["color.primary", "color.text.body", "spacing.page.margin"]

  component_tokens:
    description: "Map alias tokens to specific component properties"
    inherits_from: "alias_tokens"
    changes: "Change when component design changes"
    examples: ["button.primary.bg", "card.padding", "input.borderColor"]
```

### 4.3 Theming via Tokens
Theming is achieved by swapping alias tokens while keeping component tokens stable:

```json
{
  "light_theme": {
    "color.bg.page": "#FFFFFF",
    "color.text.primary": "#0F172A",
    "color.bg.surface": "#F8FAFC",
    "color.border.default": "#E2E8F0"
  },
  "dark_theme": {
    "color.bg.page": "#0F172A",
    "color.text.primary": "#F8FAFC",
    "color.bg.surface": "#1E293B",
    "color.border.default": "#334155"
  }
}
```

Component tokens (`button.primary.bg: "{color.primary}"`) remain unchanged — they reference aliases that swap with the theme.

---

## 5. Platform Adaptation

### 5.1 Web (Desktop Browser)
```yaml
web_desktop:
  grid: "12-column, responsive, max-width 1280-1440px"
  typography_base: "16px"
  interaction: "Mouse hover, click, keyboard, scroll"
  min_target_size: "24x24px (WCAG), 32x32px recommended"
  considerations:
    - "Wide viewport allows multi-column layouts"
    - "Hover states are essential for discoverability"
    - "Keyboard navigation must work for all interactions"
    - "System font stacking for performance"
```

### 5.2 Mobile Web
```yaml
mobile_web:
  grid: "4-column, fluid, full-width"
  typography_base: "16px (never smaller — prevents iOS zoom)"
  interaction: "Touch tap, swipe, long press, scroll"
  min_target_size: "44x44px (Apple HIG), 48x48px (Material)"
  considerations:
    - "No hover states — use tap/press states"
    - "Bottom-reachable navigation (thumb zone)"
    - "Full-width buttons on mobile"
    - "Stack columns to single column"
    - "Consider viewport height for modals/overlays"
    - "Respect safe areas (notch, home indicator)"
```

### 5.3 Native Mobile (iOS/Android)
```yaml
native_mobile:
  ios:
    typography: "SF Pro (system), 17px body"
    navigation: "Tab bar (bottom), navigation bar (top)"
    patterns: "Follow Apple HIG for native feel"
    gestures: "Swipe back, pull to refresh, long press"
  android:
    typography: "Roboto (system), 14-16sp body"
    navigation: "Bottom navigation bar, top app bar"
    patterns: "Follow Material Design 3 for native feel"
    gestures: "Back button/gesture, pull to refresh"
  shared_considerations:
    - "Respect platform conventions (users expect native patterns)"
    - "Design tokens translate to platform-specific units"
    - "Test on actual devices, not just simulators"
```

### 5.4 Desktop Application
```yaml
desktop_app:
  grid: "Flexible, potentially very wide viewports"
  typography_base: "13-14px (denser than web)"
  interaction: "Mouse, keyboard shortcuts, right-click context menus"
  considerations:
    - "Higher information density acceptable"
    - "Multi-panel layouts (sidebar + main + detail)"
    - "Keyboard shortcuts are expected"
    - "Drag-and-drop interactions"
    - "System window chrome integration"
```

### 5.5 Cross-Platform Token Mapping
```yaml
token_platform_mapping:
  spacing:
    web: "rem (relative to 16px root)"
    ios: "points (pt)"
    android: "density-independent pixels (dp)"
    desktop: "pixels (px) at system DPI"
  typography:
    web: "rem, with clamp() for fluid scaling"
    ios: "Dynamic Type sizes"
    android: "sp (scaleable pixels)"
    desktop: "px at system scale factor"
  color:
    web: "hex, rgb, hsl, oklch"
    ios: "UIColor / Color (SwiftUI)"
    android: "Color resource / Compose Color"
    desktop: "Hex or system color APIs"
```

---

## 6. Design Language Documentation Best Practices

### 6.1 Documentation Structure
```
Design Language Docs/
├── Getting Started
│   ├── Installation / Setup
│   ├── Quick Start Guide
│   └── Design Principles
├── Foundations
│   ├── Colors
│   ├── Typography
│   ├── Spacing
│   ├── Icons
│   ├── Elevation
│   └── Motion
├── Components
│   ├── [Each component]
│   │   ├── Overview & Usage
│   │   ├── Variants
│   │   ├── States
│   │   ├── Accessibility
│   │   ├── Code Examples
│   │   └── Do's and Don'ts
├── Patterns
│   ├── Forms
│   ├── Navigation
│   ├── Data Display
│   └── Feedback
├── Templates
│   ├── Marketing Pages
│   ├── Dashboard
│   └── Authentication
└── Contributing
    ├── Adding Components
    ├── Token Updates
    └── Version History
```

### 6.2 Per-Component Documentation Standard
Every component must document:
```yaml
component_docs:
  name: "[Component Name]"
  description: "[What it is and when to use it]"
  when_to_use: ["scenario 1", "scenario 2"]
  when_not_to_use: ["anti-pattern 1", "anti-pattern 2"]
  variants:
    - name: "[Variant]"
      description: "[When to use this variant]"
      visual: "[Screenshot or code preview]"
  props_or_options:
    - name: "[Prop]"
      type: "[Type]"
      default: "[Default]"
      description: "[What it does]"
  states: ["default", "hover", "focus", "active", "disabled", "loading", "error"]
  accessibility:
    role: "[ARIA role]"
    keyboard: "[Keyboard interaction]"
    screen_reader: "[Screen reader behavior]"
  code_examples:
    html: "[HTML example]"
    react: "[React example]"
    tailwind: "[Tailwind classes]"
  dos_and_donts:
    do: ["[good practice]"]
    dont: ["[bad practice]"]
```

---

## 7. Version Control for Design Languages

### 7.1 Semantic Versioning for Design
Apply semver to design language releases:
```
MAJOR.MINOR.PATCH

MAJOR (breaking): Removing components, renaming tokens, changing fundamental patterns
  Example: Removing the Card component, renaming color.primary to color.brand

MINOR (additive): New components, new variants, new tokens (no removals)
  Example: Adding a DatePicker component, adding a "ghost" button variant

PATCH (fix): Bug fixes, accessibility fixes, documentation updates
  Example: Fixing contrast ratio on disabled button, updating component docs
```

### 7.2 Change Management Process
```yaml
change_process:
  proposal:
    - "File a design change proposal with rationale"
    - "Include visual examples of before/after"
    - "Identify affected components and pages"
  review:
    - "Design review by design system maintainers"
    - "Engineering review for feasibility"
    - "Accessibility review if visual changes"
  implementation:
    - "Update tokens first"
    - "Update components that consume changed tokens"
    - "Update documentation"
    - "Migration guide for breaking changes"
  release:
    - "Version bump (semver)"
    - "Changelog entry"
    - "Notification to consumers"
    - "Deprecation notices (if applicable)"
```

### 7.3 Deprecation Strategy
```yaml
deprecation:
  process:
    - "Mark component/token as deprecated in docs"
    - "Add console warning in code (if applicable)"
    - "Provide migration path to replacement"
    - "Maintain deprecated item for 2 minor versions"
    - "Remove in next major version"
  documentation:
    - "Deprecated since: [version]"
    - "Will be removed in: [version]"
    - "Replacement: [new component/token]"
    - "Migration guide: [link]"
```

### 7.4 Token Change Impact Analysis
Before changing any token, assess impact:
```yaml
token_change_impact:
  token: "[token being changed]"
  current_value: "[current]"
  proposed_value: "[proposed]"
  components_affected: ["list of components using this token"]
  pages_affected: ["list of pages using affected components"]
  breaking: "[yes/no]"
  accessibility_impact: "[positive/neutral/negative]"
  migration_effort: "[low/medium/high]"
  approval_required: "[yes if breaking or high impact]"
```

---

## Integration Points
- **STYLE_ROUTER.md** — Style selection determines the design language foundation
- **vibe_design_workflow_knowledge.md** — Design language is built during Phases 2-3
- **visual_style_library_knowledge.md** — Each style provides a starting design language
- **design_prompting_frameworks_knowledge.md** — Prompts generate components within the language
- **brand_systems_knowledge.md** — Brand requirements constrain the design language
