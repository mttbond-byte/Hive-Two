# Style Router

## Purpose
Routes incoming design/styling tasks to the appropriate style skill. Always consult this file FIRST when visual design decisions are needed. This is the central dispatch for all visual styling in the Bondy Design & UX System.

## Style Selection Logic

### Quick Reference
| Style | Keywords | Best For | Avoid For |
|-------|----------|----------|-----------|
| Vignelli | minimalist, grid, systematic, corporate, clean | SaaS, enterprise, documentation | Playful brands, fashion |
| Brody | expressive, punk, editorial, typographic, raw | Music, culture, editorial | Corporate, healthcare |
| Abloh | deconstructed, streetwear, quotation marks, remix | Fashion, Web3, youth brands | Traditional finance, B2B |
| Cooper | warm, friendly, inclusive, rounded, accessible | Consumer apps, family, education | Luxury, avant-garde |
| Hara | empty, white space, zen, essential, Japanese | Lifestyle, wellness, premium | Information-dense dashboards |
| Scher | bold, typographic, colorful, expressive, graphic | Entertainment, media, marketing | Minimal tech products |
| Munari | playful, systematic, geometric, educational | Education, children, creative tools | Dark/serious themes |
| Hadid | fluid, parametric, dynamic, architectural, flowing | Architecture, automotive, luxury | Budget brands, utilitarian |
| Crouwel | grid, digital, systematic, Dutch, constructed | Developer tools, data, tech | Organic, handmade aesthetics |
| Kawakubo | avant-garde, deconstructed, anti-fashion, conceptual | Art, experimental, fashion | Mass-market, accessibility-first |

### Machine-Readable Style Tags
```yaml
style_attributes:
  vignelli: [minimalist, grid-strict, swiss, corporate, systematic, rational, modernist]
  brody: [expressive, punk, editorial, typographic, raw-energy, cultural, postmodern]
  abloh: [deconstructed, streetwear, remix-culture, quotation, ironic, youth, luxury-street]
  cooper: [warm, friendly, inclusive, rounded, accessible, humanist, optimistic]
  hara: [emptiness, white-space, zen, essential, japanese, reductive, contemplative]
  scher: [bold-typography, colorful, graphic, expressive, large-scale, editorial, eclectic]
  munari: [playful, systematic, geometric, educational, experimental, primary-colors, childlike-wisdom]
  hadid: [fluid, parametric, dynamic, architectural, futuristic, flowing, organic-geometry]
  crouwel: [grid-digital, constructed, dutch, systematic, pixel-influenced, technical, structured]
  kawakubo: [avant-garde, anti-fashion, deconstructed, conceptual, challenging, asymmetric, provocative]
```

### Style Fusion Routing
When the task involves combining styles or fusion requests, route to: `knowledge/design/style_fusion_engine_knowledge.md`
**Triggers**: "combine", "mix", "blend", "fusion", "hybrid style", "elements of X and Y"

### Selection Process
1. Extract project keywords from the task description or brief
2. Match against style_attributes above (highest keyword overlap wins)
3. If multiple styles match equally, consider project industry and target audience
4. If fusion is requested, route to style_fusion_engine_knowledge.md
5. Load the selected style's SKILL.md file from `skills/design/styles/`
6. Apply tokens and patterns from the SKILL.md to the current project

### Detailed Keyword Matching Algorithm
```
For each style S in style_attributes:
  score[S] = 0
  For each keyword K in task_keywords:
    If K in style_attributes[S]:
      score[S] += 1.0
    Elif K is_synonym_of any attribute in style_attributes[S]:
      score[S] += 0.7
    Elif K is_related_to any attribute in style_attributes[S]:
      score[S] += 0.3
  score[S] += industry_bonus(S, project_industry)
  score[S] += audience_bonus(S, target_audience)

selected_style = argmax(score)
If max(score) < 0.5: prompt_for_clarification()
If top_two_scores_within(0.1): suggest_fusion()
```

### Industry Mapping
```yaml
industry_to_style:
  saas_enterprise: [vignelli, crouwel]
  fintech: [vignelli, crouwel, hara]
  crypto_web3: [abloh, kawakubo, brody]
  fashion: [abloh, kawakubo, hadid]
  healthcare: [cooper, hara, vignelli]
  education: [cooper, munari]
  entertainment: [scher, brody]
  architecture: [hadid, hara]
  food_beverage: [cooper, scher, munari]
  automotive: [hadid, vignelli]
  developer_tools: [crouwel, vignelli]
  news_editorial: [brody, scher]
  wellness_lifestyle: [hara, cooper]
  gaming: [brody, abloh, hadid]
  government: [vignelli, cooper]
  luxury: [hara, hadid, kawakubo]
  children: [munari, cooper]
  music: [brody, scher, abloh]
  art_gallery: [kawakubo, hara, hadid]
  ecommerce: [cooper, vignelli, scher]
```

### Audience Mapping
```yaml
audience_to_style:
  enterprise_executives: [vignelli, hara]
  developers: [crouwel, vignelli]
  gen_z: [abloh, brody, kawakubo]
  millennials: [abloh, scher, cooper]
  families: [cooper, munari]
  children: [munari, cooper]
  creative_professionals: [brody, scher, kawakubo]
  mass_market: [cooper, vignelli]
  luxury_consumers: [hara, hadid, kawakubo]
  crypto_natives: [abloh, brody, kawakubo]
  academic: [vignelli, crouwel]
  senior_citizens: [cooper, vignelli]
```

### Compatibility Matrix Summary
(Full matrix in style_fusion_engine_knowledge.md)

#### High Compatibility Pairs (>0.8)
- Vignelli + Crouwel (0.92) — Shared grid discipline, Swiss/Dutch modernist roots
- Vignelli + Munari (0.85) — Italian rationalist tradition, systematic thinking
- Hara + Munari (0.82) — Reductive philosophy, essential forms
- Abloh + Kawakubo (0.88) — Deconstructive approach, fashion context
- Brody + Scher (0.83) — Expressive typography, editorial energy

#### Medium Compatibility Pairs (0.4-0.8)
- Vignelli + Hara (0.75) — Shared minimalism, different cultural roots
- Abloh + Brody (0.72) — Cultural energy, different eras
- Hadid + Kawakubo (0.68) — Avant-garde approach, formal vs. anti-formal
- Scher + Munari (0.65) — Playful energy, different scales
- Crouwel + Hara (0.60) — Systematic, different philosophies

#### Low Compatibility Pairs (<0.4)
- Kawakubo + Cooper (0.15) — Fundamentally opposed philosophies
- Hadid + Cooper (0.20) — Complexity vs. simplicity
- Kawakubo + Munari (0.25) — Provocation vs. education
- Hadid + Crouwel (0.30) — Fluid vs. rigid grid

**Fusion Threshold**: 0.4 minimum compatibility for fusion without explicit override. Below 0.4, warn the user and suggest alternatives or ask for explicit confirmation.

### Conflict Resolution
When the task contains conflicting signals:
1. **Industry trumps aesthetic preference** — A healthcare app requesting "punk" styling should be flagged
2. **Accessibility requirements override style** — If WCAG AA/AAA is required, Cooper or Vignelli take priority
3. **Client explicit preference wins** — If the client names a style, use it regardless of algorithmic recommendation
4. **When in doubt, default to Cooper** — The most universally accessible and safe choice

### Style File Locations
```
skills/design/styles/vignelli_style_SKILL.md
skills/design/styles/brody_style_SKILL.md
skills/design/styles/abloh_style_SKILL.md
skills/design/styles/cooper_style_SKILL.md
skills/design/styles/hara_style_SKILL.md
skills/design/styles/scher_style_SKILL.md
skills/design/styles/munari_style_SKILL.md
skills/design/styles/hadid_style_SKILL.md
skills/design/styles/crouwel_style_SKILL.md
skills/design/styles/kawakubo_style_SKILL.md
```

### Related Knowledge Files
- `knowledge/design/style_fusion_engine_knowledge.md` — Style combination logic
- `knowledge/design/visual_style_library_knowledge.md` — Style reference library
- `knowledge/design/visual_psychology_knowledge.md` — Psychology behind visual choices
- `knowledge/design/design_language_knowledge.md` — Design language construction
- `knowledge/design/vibe_design_research_knowledge.md` — Research methodology
- `knowledge/design/vibe_design_workflow_knowledge.md` — End-to-end workflow

## Handoff from UX
After UX decisions are made via UX_ROUTER.md, come here for visual styling. The flow is:
1. UX_ROUTER.md determines interaction patterns, information architecture, user flows
2. STYLE_ROUTER.md (this file) determines visual treatment
3. UX patterns + Style = complete design specification

## Handoff to Implementation
After style selection:
1. Load the style SKILL.md for design tokens (colors, typography, spacing)
2. Apply tokens to UX-defined components
3. Generate Tailwind config or CSS custom properties
4. Export component code patterns
5. Document any style-specific overrides or customizations

## Emergency Fallback
If no style clearly matches, use this safe default stack:
```yaml
fallback:
  primary_style: cooper
  typography: Inter, system-ui, sans-serif
  colors: neutral palette with one accent
  spacing: 8px base unit
  border_radius: 8px
  approach: "Clean, accessible, universally appealing"
```

## Version
- Router version: 2.0
- Last updated: 2025-01
- Styles supported: 10
- Fusion engine: v1.0
