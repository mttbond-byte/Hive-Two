# Bondy Design & UX System

This repo is a 32-file design and UX knowledge system for AI agents building web interfaces. It contains 10 designer style skills, UX pattern libraries, brand-building workflows, and a style fusion engine — all producing code-ready design tokens and Tailwind CSS.

## How to Use This System

### Task Routing — Always Start Here

**Before doing any design or UX work, read the appropriate router file first:**

| Task Type | Start By Reading | Then Load |
|-----------|-----------------|-----------|
| Visual design / styling | `knowledge/design/STYLE_ROUTER.md` | The style skill selected by the router |
| UX decisions / patterns | `knowledge/ux/UX_ROUTER.md` | The knowledge file(s) selected by the router |
| Brand identity creation | `skills/brand-identity-builder/SKILL.md` | Style skill + design knowledge as needed |
| Style fusion / blending | `knowledge/design/style_fusion_engine_knowledge.md` | The 2-3 style skills being fused |
| System overview / audit | `knowledge/system/dependency_graph.md` | Files referenced in the graph |
| Design validation / QA | `knowledge/system/validation_rules.md` | Relevant style skill for comparison |

### Loading Protocol

1. **Read the router first** — never skip straight to a style skill or knowledge file
2. **Load on demand** — only read style SKILL.md files after the router selects them (don't preload all 10)
3. **For fusion tasks** — read the fusion engine, check the compatibility matrix, then load only the selected style skills
4. **For validation** — read `knowledge/system/validation_rules.md` and compare against the active style's tokens
5. **Cross-reference** — routers and knowledge files contain cross-reference sections pointing to related files; follow them when the task spans multiple domains

### Output Standards

When generating design outputs:

- **Design tokens**: Output as JSON matching the schema in the style skills (color, typography, spacing, radius, shadow, motion)
- **Components**: Always include Tailwind CSS classes matching the active style's token values
- **Responsive**: Cover 4 breakpoints (mobile <640px, tablet 640-1024px, desktop 1024-1440px, wide >1440px)
- **Validation**: Check outputs against `knowledge/system/validation_rules.md` scoring rubric
- **Attribution**: Cite which style skill(s) informed the design (e.g., "Based on style-hara with style-vignelli accent")

## File Map

```
skills/                     → 10 style skills + 1 brand builder (actionable, code-ready)
knowledge/design/           → 10 design knowledge files + STYLE_ROUTER (theory, research, fusion)
knowledge/ux/               → 8 UX knowledge files + UX_ROUTER (patterns, decisions, writing, QA)
knowledge/system/           → dependency graph, validation rules, changelog (orchestration)
```

## Available Styles

Vignelli (modernist grid) · Crouwel (Dutch digital) · Scher (bold typography) · Brody (punk editorial) · Hara (zen minimalism) · Munari (playful geometry) · Cooper (warm rationalism) · Hadid (parametric flow) · Kawakubo (anti-design) · Abloh (streetwear deconstruction)
