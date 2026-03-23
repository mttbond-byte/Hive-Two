# Bondy Design & UX System -- Dependency Graph

> Machine-readable map of every file in the 32-file design system.
> Routers, knowledge bases, style skills, and system infrastructure are
> represented as **nodes**; relationships between them are **edges**.
> A `task_classification` block lets an orchestrator decide which files to
> load for any given user prompt.

---

```yaml
# ──────────────────────────────────────────────
#  DEPENDENCY GRAPH  ·  Bondy Design & UX System
#  version: 1.0.0
#  generated: 2026-03-20
# ──────────────────────────────────────────────

nodes:

  # ── STYLE SKILLS (11) ──────────────────────
  - id: brand-identity-builder
    path: skills/brand-identity-builder/SKILL.md
    type: skill
    loads_on: explicit_invocation

  - id: style-vignelli
    path: skills/style-vignelli/SKILL.md
    type: skill
    loads_on: routed_by_style_router

  - id: style-brody
    path: skills/style-brody/SKILL.md
    type: skill
    loads_on: routed_by_style_router

  - id: style-abloh
    path: skills/style-abloh/SKILL.md
    type: skill
    loads_on: routed_by_style_router

  - id: style-cooper
    path: skills/style-cooper/SKILL.md
    type: skill
    loads_on: routed_by_style_router

  - id: style-hara
    path: skills/style-hara/SKILL.md
    type: skill
    loads_on: routed_by_style_router

  - id: style-scher
    path: skills/style-scher/SKILL.md
    type: skill
    loads_on: routed_by_style_router

  - id: style-munari
    path: skills/style-munari/SKILL.md
    type: skill
    loads_on: routed_by_style_router

  - id: style-hadid
    path: skills/style-hadid/SKILL.md
    type: skill
    loads_on: routed_by_style_router

  - id: style-crouwel
    path: skills/style-crouwel/SKILL.md
    type: skill
    loads_on: routed_by_style_router

  - id: style-kawakubo
    path: skills/style-kawakubo/SKILL.md
    type: skill
    loads_on: routed_by_style_router

  # ── UX KNOWLEDGE (8) ───────────────────────
  - id: ux_router
    path: knowledge/ux/UX_ROUTER.md
    type: router
    loads_on: ux_task_detected

  - id: ux_decision_engine
    path: knowledge/ux/ux_decision_engine_knowledge.md
    type: knowledge
    loads_on: routed_by_ux_router

  - id: ux_information_architecture
    path: knowledge/ux/ux_information_architecture_knowledge.md
    type: knowledge
    loads_on: routed_by_ux_router

  - id: ux_interaction_patterns
    path: knowledge/ux/ux_interaction_patterns_knowledge.md
    type: knowledge
    loads_on: routed_by_ux_router

  - id: ux_writing
    path: knowledge/ux/ux_writing_knowledge.md
    type: knowledge
    loads_on: routed_by_ux_router

  - id: ux_quality_assurance
    path: knowledge/ux/ux_quality_assurance_knowledge.md
    type: knowledge
    loads_on: routed_by_ux_router

  - id: crypto_ux_patterns
    path: knowledge/ux/crypto_ux_patterns_knowledge.md
    type: knowledge
    loads_on: routed_by_ux_router

  - id: ai_agent_ux_patterns
    path: knowledge/ux/ai_agent_ux_patterns_knowledge.md
    type: knowledge
    loads_on: routed_by_ux_router

  # ── DESIGN KNOWLEDGE (10) ──────────────────
  - id: style_router
    path: knowledge/design/STYLE_ROUTER.md
    type: router
    loads_on: design_task_detected

  - id: vibe_design_research
    path: knowledge/design/vibe_design_research_knowledge.md
    type: knowledge
    loads_on: routed_by_style_router

  - id: visual_psychology
    path: knowledge/design/visual_psychology_knowledge.md
    type: knowledge
    loads_on: routed_by_style_router

  - id: vibe_design_workflow
    path: knowledge/design/vibe_design_workflow_knowledge.md
    type: knowledge
    loads_on: routed_by_style_router

  - id: design_language
    path: knowledge/design/design_language_knowledge.md
    type: knowledge
    loads_on: routed_by_style_router

  - id: visual_style_library
    path: knowledge/design/visual_style_library_knowledge.md
    type: knowledge
    loads_on: routed_by_style_router

  - id: brand_systems
    path: knowledge/design/brand_systems_knowledge.md
    type: knowledge
    loads_on: routed_by_style_router

  - id: crypto_audience_intelligence
    path: knowledge/design/crypto_audience_intelligence_knowledge.md
    type: knowledge
    loads_on: routed_by_style_router

  - id: design_prompting_frameworks
    path: knowledge/design/design_prompting_frameworks_knowledge.md
    type: knowledge
    loads_on: routed_by_style_router

  - id: style_fusion_engine
    path: knowledge/design/style_fusion_engine_knowledge.md
    type: knowledge
    loads_on: fusion_task_detected

  # ── SYSTEM INFRASTRUCTURE (3) ──────────────
  - id: dependency_graph
    path: knowledge/system/dependency_graph.md
    type: system
    loads_on: system_introspection

  - id: validation_rules
    path: knowledge/system/validation_rules.md
    type: system
    loads_on: quality_check_requested

  - id: changelog
    path: knowledge/system/changelog.md
    type: system
    loads_on: system_introspection


# ─────────────────────────────────────────────
#  EDGES
# ─────────────────────────────────────────────

edges:

  # Style Router → Style Skills (routes_to)
  - from: style_router
    to: style-vignelli
    type: routes_to
  - from: style_router
    to: style-brody
    type: routes_to
  - from: style_router
    to: style-abloh
    type: routes_to
  - from: style_router
    to: style-cooper
    type: routes_to
  - from: style_router
    to: style-hara
    type: routes_to
  - from: style_router
    to: style-scher
    type: routes_to
  - from: style_router
    to: style-munari
    type: routes_to
  - from: style_router
    to: style-hadid
    type: routes_to
  - from: style_router
    to: style-crouwel
    type: routes_to
  - from: style_router
    to: style-kawakubo
    type: routes_to

  # Style Router → Design Knowledge (routes_to)
  - from: style_router
    to: vibe_design_research
    type: routes_to
  - from: style_router
    to: visual_psychology
    type: routes_to
  - from: style_router
    to: vibe_design_workflow
    type: routes_to
  - from: style_router
    to: design_language
    type: routes_to
  - from: style_router
    to: visual_style_library
    type: routes_to
  - from: style_router
    to: brand_systems
    type: routes_to
  - from: style_router
    to: crypto_audience_intelligence
    type: routes_to
  - from: style_router
    to: design_prompting_frameworks
    type: routes_to
  - from: style_router
    to: style_fusion_engine
    type: routes_to

  # UX Router → UX Knowledge (routes_to)
  - from: ux_router
    to: ux_decision_engine
    type: routes_to
  - from: ux_router
    to: ux_information_architecture
    type: routes_to
  - from: ux_router
    to: ux_interaction_patterns
    type: routes_to
  - from: ux_router
    to: ux_writing
    type: routes_to
  - from: ux_router
    to: ux_quality_assurance
    type: routes_to
  - from: ux_router
    to: crypto_ux_patterns
    type: routes_to
  - from: ux_router
    to: ai_agent_ux_patterns
    type: routes_to

  # Style Fusion Engine → Style Skills (depends_on)
  - from: style_fusion_engine
    to: style-vignelli
    type: depends_on
  - from: style_fusion_engine
    to: style-brody
    type: depends_on
  - from: style_fusion_engine
    to: style-abloh
    type: depends_on
  - from: style_fusion_engine
    to: style-cooper
    type: depends_on
  - from: style_fusion_engine
    to: style-hara
    type: depends_on
  - from: style_fusion_engine
    to: style-scher
    type: depends_on
  - from: style_fusion_engine
    to: style-munari
    type: depends_on
  - from: style_fusion_engine
    to: style-hadid
    type: depends_on
  - from: style_fusion_engine
    to: style-crouwel
    type: depends_on
  - from: style_fusion_engine
    to: style-kawakubo
    type: depends_on

  # Brand Identity Builder (depends_on)
  - from: brand-identity-builder
    to: style_router
    type: depends_on
  - from: brand-identity-builder
    to: visual_psychology
    type: depends_on
  - from: brand-identity-builder
    to: brand_systems
    type: depends_on
  - from: brand-identity-builder
    to: design_language
    type: depends_on
  - from: brand-identity-builder
    to: visual_style_library
    type: depends_on

  # Cross-references
  - from: ux_quality_assurance
    to: validation_rules
    type: cross_references
  - from: crypto_ux_patterns
    to: crypto_audience_intelligence
    type: cross_references
  - from: ai_agent_ux_patterns
    to: ux_interaction_patterns
    type: cross_references
  - from: ai_agent_ux_patterns
    to: ux_writing
    type: cross_references
  - from: vibe_design_workflow
    to: design_prompting_frameworks
    type: cross_references
  - from: vibe_design_research
    to: visual_psychology
    type: cross_references
  - from: visual_style_library
    to: style_router
    type: cross_references
  - from: brand_systems
    to: design_language
    type: cross_references
  - from: ux_decision_engine
    to: ux_information_architecture
    type: cross_references
  - from: ux_interaction_patterns
    to: ux_writing
    type: cross_references
  - from: design_prompting_frameworks
    to: vibe_design_workflow
    type: cross_references
  - from: dependency_graph
    to: validation_rules
    type: cross_references
  - from: dependency_graph
    to: changelog
    type: cross_references
  - from: validation_rules
    to: dependency_graph
    type: cross_references


# ─────────────────────────────────────────────
#  TASK CLASSIFICATION
#  Maps user-intent regex patterns to an
#  entry file plus supplementary loads.
# ─────────────────────────────────────────────

task_classification:

  # ── Brand & Identity ───────────────────────
  - pattern: "build a brand|create identity|logo|brand identity|brand system|brand guide"
    entry: brand-identity-builder
    also_load:
      - style_router
      - visual_psychology
      - brand_systems
      - design_language

  - pattern: "brand strategy|brand positioning|brand architecture"
    entry: brand-identity-builder
    also_load:
      - brand_systems
      - crypto_audience_intelligence
      - visual_psychology

  # ── Style Selection & Exploration ──────────
  - pattern: "minimalist|clean|systematic|structured|grid-based"
    entry: style_router
    also_load:
      - style-vignelli
      - style-hara
      - style-crouwel

  - pattern: "punk|rebellious|deconstructed|raw|grunge"
    entry: style_router
    also_load:
      - style-brody
      - style-abloh
      - style-kawakubo

  - pattern: "playful|expressive|colorful|bold typography"
    entry: style_router
    also_load:
      - style-scher
      - style-munari
      - style-cooper

  - pattern: "futuristic|parametric|fluid|dynamic|architectural"
    entry: style_router
    also_load:
      - style-hadid
      - style-abloh
      - style-crouwel

  - pattern: "Japanese|zen|whitespace|negative space|subtle"
    entry: style_router
    also_load:
      - style-hara
      - style-kawakubo
      - visual_psychology

  - pattern: "retro|vintage|nostalgic|classic"
    entry: style_router
    also_load:
      - style-vignelli
      - style-cooper
      - style-crouwel

  - pattern: "streetwear|hypebeast|luxury street|fashion"
    entry: style_router
    also_load:
      - style-abloh
      - style-kawakubo
      - crypto_audience_intelligence

  # ── Style Fusion ───────────────────────────
  - pattern: "combine styles|fusion|mix|blend|merge styles|hybrid style"
    entry: style_fusion_engine
    also_load:
      - style_router
      - visual_style_library

  # ── UX Design ──────────────────────────────
  - pattern: "user flow|user journey|navigation|sitemap|page structure"
    entry: ux_router
    also_load:
      - ux_information_architecture
      - ux_interaction_patterns

  - pattern: "wireframe|layout|component|interface design|UI"
    entry: ux_router
    also_load:
      - ux_interaction_patterns
      - ux_decision_engine
      - style_router

  - pattern: "UX writing|microcopy|copy|tone of voice|error message"
    entry: ux_router
    also_load:
      - ux_writing
      - ux_interaction_patterns

  - pattern: "usability|heuristic|audit|UX review|quality"
    entry: ux_router
    also_load:
      - ux_quality_assurance
      - validation_rules
      - ux_decision_engine

  - pattern: "decision framework|which pattern|should I use"
    entry: ux_router
    also_load:
      - ux_decision_engine
      - ux_interaction_patterns
      - ux_information_architecture

  # ── AI & Agent UX ──────────────────────────
  - pattern: "AI interface|chat UI|agent|conversational|LLM|bot|copilot"
    entry: ux_router
    also_load:
      - ai_agent_ux_patterns
      - ux_interaction_patterns
      - style_router

  - pattern: "AI onboarding|trust|explainability|AI transparency"
    entry: ux_router
    also_load:
      - ai_agent_ux_patterns
      - ux_writing
      - visual_psychology

  # ── Crypto & Web3 ──────────────────────────
  - pattern: "crypto|web3|wallet|DeFi|DEX|DAO|token|NFT|blockchain"
    entry: ux_router
    also_load:
      - crypto_ux_patterns
      - crypto_audience_intelligence
      - style_router

  - pattern: "swap|liquidity|staking|yield|gas fee"
    entry: ux_router
    also_load:
      - crypto_ux_patterns
      - ux_interaction_patterns
      - ux_writing

  # ── Visual Design Deep-Dives ───────────────
  - pattern: "color psychology|emotional design|perception|cognitive"
    entry: style_router
    also_load:
      - visual_psychology
      - design_language

  - pattern: "vibe|aesthetic|mood|atmosphere|feel|tone"
    entry: style_router
    also_load:
      - vibe_design_research
      - vibe_design_workflow
      - visual_psychology

  - pattern: "design token|spacing|typography scale|color system"
    entry: style_router
    also_load:
      - design_language
      - visual_style_library

  - pattern: "image prompt|Midjourney|DALL-E|Stable Diffusion|generate image"
    entry: style_router
    also_load:
      - design_prompting_frameworks
      - vibe_design_workflow
      - visual_style_library

  - pattern: "audience|persona|target user|demographic|market"
    entry: style_router
    also_load:
      - crypto_audience_intelligence
      - visual_psychology
      - brand_systems

  # ── System & Meta ──────────────────────────
  - pattern: "validate|check|lint|quality gate|score"
    entry: validation_rules
    also_load:
      - dependency_graph
      - ux_quality_assurance

  - pattern: "system status|what files|architecture|dependency"
    entry: dependency_graph
    also_load:
      - changelog
      - validation_rules

  - pattern: "changelog|version|what changed|release notes"
    entry: changelog
    also_load:
      - dependency_graph
```

---

**How to use this graph:**

1. **Task routing** -- Match the user prompt against `task_classification` patterns (top-to-bottom, first match wins). Load the `entry` file, then lazy-load every file in `also_load`.
2. **Dependency resolution** -- Before executing a node, walk its `depends_on` edges and ensure those nodes are loaded first.
3. **Cross-reference enrichment** -- After primary generation, check `cross_references` edges for supplementary context that may improve quality.
