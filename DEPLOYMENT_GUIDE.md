# Bondy Design & UX System — Deployment Guide

## Overview

The Bondy Design & UX System is a comprehensive design and UX knowledge system for AI agents building web interfaces. It provides 32 interconnected files across 4 directories, covering visual styles, UX patterns, brand building, and system orchestration.

This system enables an AI agent to:
- Select and apply design styles from 10 iconic designers
- Make informed UX decisions across any project type
- Build complete brand identities with code-ready tokens
- Fuse multiple styles into coherent hybrid designs
- Validate design quality against programmatic rules

## Architecture

```
skills/                          → 11 actionable skill files
├── brand-identity-builder/      → Brand creation workflow
└── style-*/                     → 10 designer-specific style guides

knowledge/
├── ux/                          → 8 UX pattern & decision files
├── design/                      → 10 visual design knowledge files
└── system/                      → 3 orchestration & validation files
```

### Directory Breakdown

| Directory | Files | Purpose |
|-----------|-------|---------|
| `skills/` | 11 | Actionable style skills (10 designers) + brand identity builder |
| `knowledge/ux/` | 8 | UX patterns, interaction design, writing, quality, crypto, AI agent UX |
| `knowledge/design/` | 10 | Visual style, psychology, research, workflow, fusion engine, prompting |
| `knowledge/system/` | 3 | Dependency graph, validation rules, changelog |

## Quick Start

### For UX Tasks
Start at `knowledge/ux/UX_ROUTER.md` — it classifies your task and routes to the correct knowledge file.

### For Design/Style Tasks
Start at `knowledge/design/STYLE_ROUTER.md` — it matches project requirements to the best style.

### For Brand Creation
Start at `skills/brand-identity-builder/SKILL.md` — it walks through the full brand identity process.

### For Style Fusion
Start at `knowledge/design/style_fusion_engine_knowledge.md` — it enables combining two styles.

### For System Overview
Start at `knowledge/system/dependency_graph.md` — it maps all files, relationships, and loading triggers.

## File Inventory

### Skills (11 files)

| File | Description |
|------|-------------|
| `skills/brand-identity-builder/SKILL.md` | Brand identity creation workflow with token output templates |
| `skills/style-vignelli/SKILL.md` | Massimo Vignelli — Modernist grid design, Helvetica, red/black/white |
| `skills/style-brody/SKILL.md` | Neville Brody — Punk typography, editorial expression, dark palettes |
| `skills/style-abloh/SKILL.md` | Virgil Abloh — Deconstruction, quotation marks, industrial aesthetic |
| `skills/style-cooper/SKILL.md` | Muriel Cooper — Warm rationalism, layered depth, accessible design |
| `skills/style-hara/SKILL.md` | Kenya Hara — Emptiness, white space, subtraction, MUJI aesthetic |
| `skills/style-scher/SKILL.md` | Paula Scher — Bold typography, vivid color, type as image |
| `skills/style-munari/SKILL.md` | Bruno Munari — Systematic playfulness, primary shapes, geometric |
| `skills/style-hadid/SKILL.md` | Zaha Hadid — Fluid architecture, parametric curves, gradient |
| `skills/style-crouwel/SKILL.md` | Wim Crouwel — Grid systems, digital typography, Dutch modernism |
| `skills/style-kawakubo/SKILL.md` | Rei Kawakubo — Anti-design, radical asymmetry, conceptual disruption |

### Knowledge/UX (8 files)

| File | Description |
|------|-------------|
| `knowledge/ux/UX_ROUTER.md` | Entry point for UX tasks — classifies and routes to correct file |
| `knowledge/ux/ux_decision_engine_knowledge.md` | UX decision frameworks with programmatic scoring |
| `knowledge/ux/ux_information_architecture_knowledge.md` | Navigation models, content organization, site maps |
| `knowledge/ux/ux_interaction_patterns_knowledge.md` | Forms, feedback, loading states, responsive interactions |
| `knowledge/ux/ux_writing_knowledge.md` | Microcopy, error messages, AI-specific copy patterns |
| `knowledge/ux/ux_quality_assurance_knowledge.md` | Heuristic evaluation, accessibility, automated validation |
| `knowledge/ux/crypto_ux_patterns_knowledge.md` | Wallet connection, DeFi, NFT, transaction UX |
| `knowledge/ux/ai_agent_ux_patterns_knowledge.md` | Chat UI, streaming, confidence, agent status, multi-agent |

### Knowledge/Design (10 files)

| File | Description |
|------|-------------|
| `knowledge/design/STYLE_ROUTER.md` | Entry point for style selection — matches keywords to styles |
| `knowledge/design/vibe_design_research_knowledge.md` | Research methodology, mood boards, competitive analysis |
| `knowledge/design/visual_psychology_knowledge.md` | Color psychology, Gestalt principles, cognitive load |
| `knowledge/design/vibe_design_workflow_knowledge.md` | Design workflow phases with automation hooks |
| `knowledge/design/design_language_knowledge.md` | Design language construction, atomic design, token architecture |
| `knowledge/design/visual_style_library_knowledge.md` | Style overview, historical context, token format cross-reference |
| `knowledge/design/brand_systems_knowledge.md` | Brand architecture, consistency frameworks, audit checklists |
| `knowledge/design/crypto_audience_intelligence_knowledge.md` | Crypto audience segments, visual preferences, trust signals |
| `knowledge/design/design_prompting_frameworks_knowledge.md` | Design prompting templates, code-generation prompts |
| `knowledge/design/style_fusion_engine_knowledge.md` | Style combination system, compatibility matrix, fusion presets |

### Knowledge/System (3 files)

| File | Description |
|------|-------------|
| `knowledge/system/dependency_graph.md` | Machine-readable map of all files, edges, and task classification |
| `knowledge/system/validation_rules.md` | Programmatic quality checks and scoring rubric |
| `knowledge/system/changelog.md` | Version history for the design system |

## How Each Style Skill Is Structured

Every style SKILL.md follows the same enhanced template:

1. **Philosophy & Principles** — Designer's core philosophy and visual principles
2. **Visual Characteristics** — Detailed description of the style's visual language
3. **Design Tokens** — Full JSON block with color, typography, spacing, radius, shadow, motion
4. **Tailwind Configuration** — Complete `tailwind.config.js` extend block
5. **Component Patterns** — 5 core components (Button, Card, Navigation, Input, Modal) with Tailwind classes and state descriptions
6. **Responsive Breakpoints** — 4-breakpoint table with style-specific adaptation rules
7. **Anti-Patterns** — What to avoid when using this style
8. **Use Cases** — Industries and project types the style suits

## Token Schema

All design tokens follow a consistent JSON schema:

```json
{
  "meta": { "style": "...", "version": "1.0.0" },
  "color": { "primary": { "value": "#...", "usage": "..." }, "..." },
  "typography": { "family": {}, "scale": {}, "weight": {} },
  "spacing": { "unit": "8px", "scale": [] },
  "radius": {},
  "shadow": {},
  "motion": { "duration": {}, "easing": {} }
}
```

## Version

**v1.0.0** — 2026-03-20

See `knowledge/system/changelog.md` for full version history.
