# Vibe Design Workflow Knowledge

## Purpose
Defines the end-to-end design workflow from project brief to developer handoff in the Bondy Design & UX System. Each phase has clear inputs, activities, outputs, validation checkpoints, and automation hooks.

---

## Workflow Overview

```
Phase 1: Discovery ──> Phase 2: Definition ──> Phase 3: Design ──> Phase 4: Refinement ──> Phase 5: Handoff
   [Research]            [Direction]            [Creation]           [Polish]              [Delivery]
   1-2 days              1-2 days               2-5 days             1-2 days              1 day
```

**Total typical timeline**: 6-12 days for a full design project
**Express timeline**: 3-5 days (reduced scope, fewer iterations)
**Token-only timeline**: 1-2 days (style selection + token generation only)

---

## Phase 1: Discovery

### Inputs
- Project brief or task description
- Business goals and constraints
- Target audience definition
- Technical constraints (platform, framework, existing design system)
- Brand assets (if any existing)
- Competitive context

### Activities

#### 1.1 Stakeholder Alignment
```yaml
stakeholder_alignment:
  questions:
    - "What is the primary business goal of this project?"
    - "Who is the target audience? Be specific about demographics and psychographics."
    - "What existing brand elements must be preserved?"
    - "What competitors or inspirations should we reference?"
    - "What is the emotional tone we're aiming for? (3-5 adjectives)"
    - "What are the hard constraints? (timeline, budget, platform, accessibility)"
    - "What does success look like? (metrics, KPIs)"
  outputs:
    - aligned_brief: "Agreed project brief document"
    - keywords: "5-10 keywords describing desired visual direction"
    - constraints: "Non-negotiable requirements list"
```

#### 1.2 Research Execution
Follow the methodology in `vibe_design_research_knowledge.md`:
- Competitive visual audit (minimum 3, ideal 5-10)
- Audience visual preference mapping
- Color and typography research
- Trend analysis (macro → micro → application)

#### 1.3 Psychology Review
Consult `visual_psychology_knowledge.md` to validate research findings:
- Do chosen colors align with intended emotional response?
- Does the emerging direction support trust and credibility for this audience?
- Are there cognitive load concerns to address early?

### Outputs
- Research summary document
- Competitive landscape map
- Audience visual preference profile
- Initial keyword set for STYLE_ROUTER
- Identified risks and constraints

### Validation Checkpoint
```yaml
phase_1_gate:
  required:
    - research_summary: "Complete with minimum 3 competitor audits"
    - audience_profile: "Defined with visual preferences"
    - keyword_set: "5+ keywords extracted for style routing"
    - stakeholder_sign_off: "Brief and direction approved"
  automated_checks:
    - keywords_extracted: true
    - competitor_count: ">= 3"
    - audience_defined: true
  gate_decision: "PASS if all required items complete, FAIL otherwise"
  on_fail: "Return to stakeholder alignment with specific gaps identified"
```

### Automation Hook: Phase 1 → Phase 2
```yaml
transition_trigger:
  event: "phase_1_gate_passed"
  auto_actions:
    - action: "route_to_style_router"
      input: "keyword_set from research summary"
      target: "STYLE_ROUTER.md"
    - action: "prepare_moodboard_brief"
      input: "research_summary + audience_profile"
    - action: "log_phase_completion"
      data: { phase: 1, timestamp: "auto", duration: "calculated" }
```

---

## Phase 2: Definition

### Inputs
- Phase 1 outputs (research summary, keywords, audience profile)
- STYLE_ROUTER.md recommendation

### Activities

#### 2.1 Style Selection
1. Feed keywords into `STYLE_ROUTER.md`
2. Receive style recommendation (single style or fusion)
3. Load the recommended SKILL.md file
4. If fusion: load `style_fusion_engine_knowledge.md` and blend tokens

#### 2.2 Mood Board Creation
Follow `vibe_design_research_knowledge.md` Section 2:
1. Source 25-30 images aligned with selected style
2. Curate to 8-12 final images
3. Extract themes, colors, textures, typography direction
4. Present mood board for stakeholder alignment

#### 2.3 Design Token Definition
Using the selected style's SKILL.md as foundation:

```yaml
token_definition_process:
  step_1: "Load base tokens from style SKILL.md"
  step_2: "Customize colors to match brand/mood board"
  step_3: "Select typography (confirm fonts from research)"
  step_4: "Define spacing scale (base unit × multipliers)"
  step_5: "Define elevation/shadow scale"
  step_6: "Define border radius scale"
  step_7: "Define responsive breakpoints"
  step_8: "Define motion/animation tokens"
  step_9: "Export as JSON, CSS custom properties, and Tailwind config"
```

**Standard Token Schema:**
```json
{
  "color": {
    "primary": { "50": "#hex", "100": "#hex", "...", "900": "#hex" },
    "secondary": { "50": "#hex", "...", "900": "#hex" },
    "accent": { "50": "#hex", "...", "900": "#hex" },
    "neutral": { "50": "#hex", "...", "950": "#hex" },
    "semantic": {
      "success": "#hex",
      "warning": "#hex",
      "error": "#hex",
      "info": "#hex"
    }
  },
  "typography": {
    "fontFamily": {
      "heading": "Font Name, fallback",
      "body": "Font Name, fallback",
      "mono": "Font Name, fallback"
    },
    "fontSize": {
      "xs": "0.75rem",
      "sm": "0.875rem",
      "base": "1rem",
      "lg": "1.125rem",
      "xl": "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
      "5xl": "3rem"
    },
    "fontWeight": {
      "normal": "400",
      "medium": "500",
      "semibold": "600",
      "bold": "700"
    },
    "lineHeight": {
      "tight": "1.25",
      "normal": "1.5",
      "relaxed": "1.75"
    }
  },
  "spacing": {
    "base": "0.25rem",
    "scale": [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64]
  },
  "borderRadius": {
    "none": "0",
    "sm": "0.125rem",
    "md": "0.375rem",
    "lg": "0.5rem",
    "xl": "0.75rem",
    "2xl": "1rem",
    "full": "9999px"
  },
  "shadow": {
    "sm": "0 1px 2px rgba(0,0,0,0.05)",
    "md": "0 4px 6px rgba(0,0,0,0.07)",
    "lg": "0 10px 15px rgba(0,0,0,0.1)",
    "xl": "0 20px 25px rgba(0,0,0,0.15)"
  },
  "breakpoints": {
    "sm": "640px",
    "md": "768px",
    "lg": "1024px",
    "xl": "1280px",
    "2xl": "1536px"
  }
}
```

#### 2.4 Component Direction
Define the visual direction for key components:
- Button styles (primary, secondary, ghost, destructive)
- Card treatments (elevation, border, background)
- Input field styles (outlined, filled, underlined)
- Navigation approach (top bar, sidebar, tabs)
- Typography hierarchy (heading scale, body, caption)

### Outputs
- Selected style (with SKILL.md reference)
- Approved mood board
- Complete design token set (JSON + CSS + Tailwind)
- Component direction document
- Typography selections (confirmed fonts)

### Validation Checkpoint
```yaml
phase_2_gate:
  required:
    - style_selected: "Style name and SKILL.md reference"
    - mood_board_approved: "Stakeholder sign-off on mood board"
    - tokens_defined: "Complete token set in standard schema"
    - fonts_selected: "Heading + body + mono fonts confirmed"
    - component_direction: "At least button, card, input, nav defined"
  automated_checks:
    - token_schema_valid: "JSON validates against standard schema"
    - color_contrast_check: "All text/background combos meet WCAG AA"
    - font_loading_test: "Fonts load in < 300ms"
    - responsive_breakpoints_defined: true
  gate_decision: "PASS if all required + all automated checks pass"
  on_fail: "Identify failing checks and iterate on specific tokens"
```

### Automation Hook: Phase 2 → Phase 3
```yaml
transition_trigger:
  event: "phase_2_gate_passed"
  auto_actions:
    - action: "generate_tailwind_config"
      input: "design_tokens"
      output: "tailwind.config.js partial"
    - action: "generate_css_variables"
      input: "design_tokens"
      output: ":root CSS custom properties"
    - action: "prepare_component_templates"
      input: "component_direction + tokens"
    - action: "log_phase_completion"
      data: { phase: 2, timestamp: "auto", style: "selected_style" }
```

---

## Phase 3: Design

### Inputs
- Phase 2 outputs (tokens, mood board, component direction)
- UX patterns (from UX_ROUTER.md workflow)
- Content (real or representative)

### Activities

#### 3.1 Component Design
Design core components using the token set:

**Component Priority Order:**
1. **Typography** — Heading hierarchy, body text, links, labels
2. **Buttons** — Primary, secondary, ghost, icon, loading states
3. **Form inputs** — Text, select, checkbox, radio, toggle, error states
4. **Cards** — Content card, action card, feature card
5. **Navigation** — Header, sidebar, breadcrumbs, tabs, mobile nav
6. **Feedback** — Alerts, toasts, modals, empty states, loading
7. **Data display** — Tables, lists, stats, badges, avatars
8. **Layout** — Container, grid, stack, divider

**Per component, define:**
```yaml
component_spec:
  name: "[Component Name]"
  variants: ["primary", "secondary", "ghost"]
  sizes: ["sm", "md", "lg"]
  states: ["default", "hover", "active", "focus", "disabled", "loading"]
  tokens_used:
    colors: ["primary.600", "neutral.100"]
    typography: ["fontSize.sm", "fontWeight.medium"]
    spacing: ["spacing.2", "spacing.4"]
    borderRadius: ["borderRadius.md"]
    shadow: ["shadow.sm"]
  responsive_behavior: "[description]"
  accessibility: "[ARIA roles, keyboard interaction]"
  code_pattern: "[Tailwind classes or CSS]"
```

#### 3.2 Layout Design
- Define page-level layouts (marketing, dashboard, content, auth)
- Grid system (12-column, flexible, or custom based on style)
- Responsive behavior at each breakpoint
- Container max-widths and padding

```yaml
layout_templates:
  marketing_page:
    sections: [hero, features, testimonials, cta, footer]
    grid: "12-column, max-width 1280px, centered"
    responsive: "Stack to single column below md"
  dashboard:
    sections: [sidebar, header, main_content, detail_panel]
    grid: "sidebar 256px fixed, main fluid"
    responsive: "Sidebar collapses to mobile nav below lg"
  content_page:
    sections: [header, content, sidebar]
    grid: "Content 65%, sidebar 35%, max-width 1024px"
    responsive: "Sidebar moves below content at md"
  auth_page:
    sections: [branding_panel, form_panel]
    grid: "50/50 split on desktop"
    responsive: "Form only on mobile, branding hidden"
```

#### 3.3 Responsive Adaptation
For each component and layout, define behavior at:
- **Mobile** (< 640px): Touch-first, single column, larger tap targets
- **Tablet** (640-1024px): Hybrid layout, sidebar optional
- **Desktop** (1024-1280px): Full layout, multi-column
- **Wide** (> 1280px): Max-width container, content doesn't stretch further

#### 3.4 Dark Mode / Theme Variants
If the project requires dark mode:
- Generate inverted token set (not just color inversion — thoughtful adaptation)
- Reduce shadow intensity in dark mode (shadows are less visible)
- Adjust image treatments (reduce brightness by 10-15%)
- Verify all contrast ratios in dark context

### Outputs
- Complete component library with all states
- Page layouts for all key views
- Responsive specifications
- Dark mode token set (if applicable)
- Interaction specifications (hover, focus, active, transitions)

### Validation Checkpoint
```yaml
phase_3_gate:
  required:
    - components_designed: "All priority 1-5 components complete"
    - layouts_defined: "All key page types laid out"
    - responsive_specs: "Behavior defined for all breakpoints"
    - states_defined: "All interactive states for all components"
  automated_checks:
    - accessibility_audit: "All components have ARIA labels, keyboard nav"
    - contrast_check: "All text passes WCAG AA in all themes"
    - touch_target_check: "All interactive elements >= 44px on mobile"
    - consistency_check: "Token usage is consistent across components"
  gate_decision: "PASS if required items complete + no critical accessibility failures"
  on_fail: "Prioritize accessibility fixes, then visual consistency"
```

### Automation Hook: Phase 3 → Phase 4
```yaml
transition_trigger:
  event: "phase_3_gate_passed"
  auto_actions:
    - action: "run_accessibility_report"
      scope: "all components + all layouts"
    - action: "generate_component_code"
      input: "component_specs + tokens"
      output: "React/HTML component templates"
    - action: "prepare_review_document"
      input: "all phase 3 outputs"
    - action: "log_phase_completion"
      data: { phase: 3, timestamp: "auto", components_count: "calculated" }
```

---

## Phase 4: Refinement

### Inputs
- Phase 3 outputs (components, layouts, specs)
- Stakeholder feedback
- Accessibility audit results
- QA findings

### Activities

#### 4.1 Design Review
```yaml
review_checklist:
  visual_consistency:
    - "Token usage is consistent (no one-off values)"
    - "Spacing follows the defined scale"
    - "Colors are from the defined palette only"
    - "Typography follows the defined hierarchy"
    - "Icons are consistent in style and size"
  accessibility:
    - "All text meets WCAG AA contrast (4.5:1 normal, 3:1 large)"
    - "Focus states are visible and consistent"
    - "Touch targets are minimum 44x44px on mobile"
    - "Color is not the sole means of conveying information"
    - "Screen reader flow makes logical sense"
  responsiveness:
    - "All layouts work at 320px minimum width"
    - "No horizontal scrolling on mobile"
    - "Touch interactions don't conflict with scroll"
    - "Images scale appropriately"
  performance:
    - "Total font file size < 200KB"
    - "No unnecessary large images in design"
    - "Animation/motion respects prefers-reduced-motion"
    - "Component complexity is reasonable for rendering"
```

#### 4.2 Iteration Process
1. Collect all feedback (stakeholder + QA + accessibility)
2. Categorize: Critical (must fix) / Important (should fix) / Nice-to-have
3. Address critical items first
4. Re-validate after fixes
5. Maximum 2-3 iteration rounds (prevent infinite loops)

#### 4.3 Final Polish
- Micro-interactions and transitions
- Loading states and skeleton screens
- Empty states and error states
- Edge cases (long text, missing images, extreme data)
- Final accessibility pass

### Outputs
- Refined component library (all feedback addressed)
- Finalized page designs
- Accessibility compliance report
- Known limitations document

### Validation Checkpoint
```yaml
phase_4_gate:
  required:
    - all_critical_fixes: "All critical review items resolved"
    - accessibility_pass: "WCAG AA compliance confirmed"
    - stakeholder_approval: "Final design approved"
  automated_checks:
    - zero_critical_issues: true
    - contrast_all_pass: true
    - responsive_all_pass: true
  gate_decision: "PASS if zero critical issues + stakeholder approval"
  on_fail: "One more iteration round on critical items only"
```

### Automation Hook: Phase 4 → Phase 5
```yaml
transition_trigger:
  event: "phase_4_gate_passed"
  auto_actions:
    - action: "prepare_handoff_package"
      input: "all finalized outputs"
    - action: "generate_developer_specs"
      input: "component specs + tokens + layouts"
    - action: "export_design_tokens"
      formats: ["json", "css", "tailwind", "scss"]
    - action: "log_phase_completion"
      data: { phase: 4, timestamp: "auto", iterations: "count" }
```

---

## Phase 5: Handoff

### Inputs
- All finalized Phase 4 outputs
- Developer team context (framework, tooling, existing codebase)

### Activities

#### 5.1 Developer Specification
For each component, provide:
```yaml
developer_spec:
  component: "[Name]"
  html_structure: "[Semantic HTML template]"
  tailwind_classes: "[Complete Tailwind class string]"
  css_alternative: "[CSS custom properties version]"
  responsive_classes: "[Breakpoint-specific classes]"
  interactive_states: "[Hover, focus, active classes]"
  accessibility_attributes: "[ARIA roles, labels, keyboard]"
  animation: "[Transition/animation CSS]"
  notes: "[Any special implementation notes]"
```

#### 5.2 Token Export
Export tokens in all required formats:
- **JSON** — For JavaScript/TypeScript consumption
- **CSS Custom Properties** — For vanilla CSS projects
- **Tailwind Config** — For Tailwind CSS projects
- **SCSS Variables** — For Sass-based projects
- **Design Token Format** — W3C Design Token Community Group format

#### 5.3 Documentation
- Component usage guidelines (do's and don'ts)
- Layout templates with grid specifications
- Responsive behavior documentation
- Accessibility requirements per component
- Motion/animation specifications
- Color usage guidelines (when to use which color)

#### 5.4 Asset Delivery
- Icon set (SVG, optimized)
- Font files (WOFF2 preferred)
- Image assets (optimized, responsive sizes)
- Favicon and app icons set

### Outputs
- Complete developer handoff package
- Exported design tokens (all formats)
- Component documentation
- Asset package
- Implementation priority guide

### Final Validation
```yaml
phase_5_gate:
  required:
    - tokens_exported: "All formats generated and validated"
    - developer_specs: "All components documented"
    - assets_delivered: "All assets optimized and organized"
    - documentation_complete: "Usage guidelines for all components"
  automated_checks:
    - token_format_valid: "All export formats parse correctly"
    - asset_optimization: "All images < 200KB, SVGs optimized"
    - font_formats: "WOFF2 files present for all fonts"
  gate_decision: "PASS = project complete, FAIL = address gaps"
```

---

## Dependency Graph Integration

This workflow integrates with the broader project dependency graph:
```yaml
dependencies:
  phase_1:
    depends_on: ["project_brief", "stakeholder_access"]
    feeds_into: ["phase_2", "ux_research"]
  phase_2:
    depends_on: ["phase_1", "STYLE_ROUTER.md", "style_SKILL.md"]
    feeds_into: ["phase_3", "ux_patterns"]
  phase_3:
    depends_on: ["phase_2", "ux_patterns", "content"]
    feeds_into: ["phase_4", "development_planning"]
  phase_4:
    depends_on: ["phase_3", "stakeholder_review"]
    feeds_into: ["phase_5"]
  phase_5:
    depends_on: ["phase_4", "development_readiness"]
    feeds_into: ["development_sprint"]
```

---

## Express Workflow (Accelerated)

For time-constrained projects, merge phases:
1. **Discovery + Definition** (1 day): Quick research, style selection, token generation
2. **Design** (1-2 days): Core components only (button, card, input, nav)
3. **Refinement + Handoff** (1 day): Quick review, token export, developer brief

**Express cuts:**
- Competitor audit reduced to 3 (from 5-10)
- Mood board optional (rely on style SKILL.md defaults)
- Only top-priority components designed
- Single iteration round
- Documentation kept minimal

---

## Integration Points
- **STYLE_ROUTER.md** — Phase 2 style selection
- **vibe_design_research_knowledge.md** — Phase 1 research methodology
- **visual_psychology_knowledge.md** — Phase 1 psychology review
- **design_language_knowledge.md** — Phase 2-3 language construction
- **brand_systems_knowledge.md** — Phase 1-2 brand alignment
- **design_prompting_frameworks_knowledge.md** — Phase 3 component generation
