# Changelog

All notable changes to the Bondy Design & UX System are documented in this
file. The format is based on [Keep a Changelog](https://keepachangelog.com/)
and this project adheres to [Semantic Versioning](https://semver.org/).

---

## [1.0.0] - 2026-03-20

### Added

#### Style Skills (11 files)
- **Brand Identity Builder** (`skills/brand-identity-builder/SKILL.md`) -- End-to-end brand creation skill orchestrating style selection, token generation, logo direction, and brand guideline output.
- **Vignelli Style** (`skills/style-vignelli/SKILL.md`) -- Massimo Vignelli design philosophy: rigorous grids, limited typefaces, systematic color palettes, and information-driven clarity.
- **Brody Style** (`skills/style-brody/SKILL.md`) -- Neville Brody design philosophy: deconstructed typography, editorial punk energy, experimental layouts, and raw graphic intensity.
- **Abloh Style** (`skills/style-abloh/SKILL.md`) -- Virgil Abloh design philosophy: quotation-mark aesthetics, streetwear-luxury tension, the 3% rule, and cross-disciplinary remix culture.
- **Cooper Style** (`skills/style-cooper/SKILL.md`) -- Muriel Cooper design philosophy: computational design, dynamic media, layered information spaces, and MIT Media Lab experimentalism.
- **Hara Style** (`skills/style-hara/SKILL.md`) -- Kenya Hara design philosophy: emptiness as communication, white as active medium, tactile minimalism, and exformation over information.
- **Scher Style** (`skills/style-scher/SKILL.md`) -- Paula Scher design philosophy: monumental typography, painterly lettering, identity through scale, and environmental graphic energy.
- **Munari Style** (`skills/style-munari/SKILL.md`) -- Bruno Munari design philosophy: playful systems, art-as-research, pedagogical clarity, and the unity of beauty and function.
- **Hadid Style** (`skills/style-hadid/SKILL.md`) -- Zaha Hadid design philosophy: parametric fluidity, anti-orthogonal geometry, dynamic spatial flows, and digital-era maximalism.
- **Crouwel Style** (`skills/style-crouwel/SKILL.md`) -- Wim Crouwel design philosophy: gridnik precision, New Alphabet experimentation, systematic spacing, and Dutch functionalism.
- **Kawakubo Style** (`skills/style-kawakubo/SKILL.md`) -- Rei Kawakubo design philosophy: anti-fashion disruption, in-between aesthetics, conceptual voids, and Comme des Garcons abstraction.

#### UX Knowledge (8 files)
- **UX Router** (`knowledge/ux/UX_ROUTER.md`) -- Central dispatcher for all UX-related queries; classifies intent and routes to the appropriate UX knowledge module.
- **UX Decision Engine** (`knowledge/ux/ux_decision_engine_knowledge.md`) -- Frameworks for choosing between competing UX patterns: trade-off matrices, decision trees, and context-dependent recommendations.
- **Information Architecture** (`knowledge/ux/ux_information_architecture_knowledge.md`) -- Navigation models, content hierarchies, card sorting heuristics, sitemap patterns, and taxonomy design.
- **Interaction Patterns** (`knowledge/ux/ux_interaction_patterns_knowledge.md`) -- Canonical UI patterns for common tasks: forms, data tables, search, filtering, pagination, drag-and-drop, and infinite scroll.
- **UX Writing** (`knowledge/ux/ux_writing_knowledge.md`) -- Microcopy guidelines, tone frameworks, error message construction, onboarding copy, and accessibility-aware writing.
- **Quality Assurance** (`knowledge/ux/ux_quality_assurance_knowledge.md`) -- Heuristic evaluation checklists, usability audit workflows, and severity-rating scales for UX issues.
- **Crypto UX Patterns** (`knowledge/ux/crypto_ux_patterns_knowledge.md`) -- Wallet connection flows, transaction signing UX, gas estimation UI, DeFi-specific patterns, and on-chain feedback loops.
- **AI Agent UX Patterns** (`knowledge/ux/ai_agent_ux_patterns_knowledge.md`) -- Conversational UI patterns, trust calibration, explainability surfaces, human-in-the-loop design, and progressive AI disclosure.

#### Design Knowledge (10 files)
- **Style Router** (`knowledge/design/STYLE_ROUTER.md`) -- Central dispatcher for all design and style queries; classifies aesthetic intent and routes to the appropriate style skill or design knowledge module.
- **Vibe Design Research** (`knowledge/design/vibe_design_research_knowledge.md`) -- Research foundations for vibe-driven design: emotional mapping, aesthetic taxonomies, cultural signal analysis, and trend interpretation.
- **Visual Psychology** (`knowledge/design/visual_psychology_knowledge.md`) -- How humans perceive color, shape, space, and motion; Gestalt principles applied to digital interfaces; emotional triggers of visual form.
- **Vibe Design Workflow** (`knowledge/design/vibe_design_workflow_knowledge.md`) -- Step-by-step workflow from mood/vibe articulation through moodboarding, token derivation, component styling, and final review.
- **Design Language** (`knowledge/design/design_language_knowledge.md`) -- Foundational principles of design-token architecture: naming conventions, semantic layers, theme-ability, and platform-agnostic token structures.
- **Visual Style Library** (`knowledge/design/visual_style_library_knowledge.md`) -- Catalog of reusable visual motifs, texture patterns, gradient recipes, icon styles, and illustration conventions across all ten designer philosophies.
- **Brand Systems** (`knowledge/design/brand_systems_knowledge.md`) -- Multi-scale brand architecture: sub-brands, co-branding, brand extension rules, consistency frameworks, and brand governance models.
- **Crypto Audience Intelligence** (`knowledge/design/crypto_audience_intelligence_knowledge.md`) -- Psychographic and behavioral profiles of crypto-native audiences: DeFi degens, institutional entrants, DAO contributors, NFT collectors, and retail newcomers.
- **Design Prompting Frameworks** (`knowledge/design/design_prompting_frameworks_knowledge.md`) -- Structured prompt templates for AI image generators (Midjourney, DALL-E, Stable Diffusion) calibrated to each designer style in the system.
- **Style Fusion Engine** (`knowledge/design/style_fusion_engine_knowledge.md`) -- Algorithm and rules for blending two or more designer styles: compatibility matrices, conflict resolution, dominant/accent assignment, and fusion token generation.

#### System Infrastructure (3 files)
- **Dependency Graph** (`knowledge/system/dependency_graph.md`) -- Machine-readable YAML map of all 32 files as nodes, typed edges (routes_to, depends_on, cross_references), and regex-based task classification for automatic file loading.
- **Validation Rules** (`knowledge/system/validation_rules.md`) -- Programmatic quality gates: token validation, component completeness, fusion checks, anti-pattern detection, scoring rubric, and agent self-check protocol.
- **Changelog** (`knowledge/system/changelog.md`) -- This file. Conventional changelog tracking all additions, changes, and removals across system versions.
