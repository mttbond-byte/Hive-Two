# UX Router

## Purpose
This router classifies incoming UX tasks and directs the agent to the correct knowledge files. Always consult this file FIRST when a UX-related task is detected.

## Task Classification

### Type 1: Information Architecture
**Triggers**: site map, navigation structure, content hierarchy, page organization, taxonomy, card sorting
**Primary file**: `ux_information_architecture_knowledge.md`
**Supporting**: `ux_decision_engine_knowledge.md`
**Weight**: 0.9

### Type 2: Interaction Design
**Triggers**: user flow, interaction, animation, micro-interaction, gesture, form design, state management
**Primary file**: `ux_interaction_patterns_knowledge.md`
**Supporting**: `ux_writing_knowledge.md`
**Weight**: 0.9

### Type 3: UX Writing & Content
**Triggers**: copy, microcopy, error message, CTA text, onboarding copy, notification text, tone of voice
**Primary file**: `ux_writing_knowledge.md`
**Supporting**: `ux_interaction_patterns_knowledge.md`
**Weight**: 0.85

### Type 4: Quality Assurance & Testing
**Triggers**: usability testing, heuristic evaluation, accessibility audit, UX review, design QA
**Primary file**: `ux_quality_assurance_knowledge.md`
**Supporting**: `knowledge/system/validation_rules.md`
**Weight**: 0.9

### Type 5: Crypto/Web3 UX
**Triggers**: wallet connection, token swap, DeFi, NFT, blockchain, gas fees, transaction signing
**Primary file**: `crypto_ux_patterns_knowledge.md`
**Supporting**: `ux_interaction_patterns_knowledge.md`, `knowledge/design/crypto_audience_intelligence_knowledge.md`
**Weight**: 0.95

### Type 6: AI & Agent UX
**Triggers**: AI interface, chatbot, copilot, agent UI, LLM, prompt input, streaming response, conversational UI
**Primary file**: `ai_agent_ux_patterns_knowledge.md`
**Supporting**: `ux_interaction_patterns_knowledge.md`, `ux_writing_knowledge.md`
**Weight**: 0.95

## Machine-Readable Task Patterns

```yaml
task_patterns:
  - pattern: "site map|navigation|content hierarchy|taxonomy|page structure"
    route_to: "ux_information_architecture_knowledge.md"
    also_load: ["ux_decision_engine_knowledge.md"]
    weight: 0.9

  - pattern: "user flow|interaction|animation|micro-interaction|form design|state"
    route_to: "ux_interaction_patterns_knowledge.md"
    also_load: ["ux_writing_knowledge.md"]
    weight: 0.9

  - pattern: "copy|microcopy|error message|CTA|onboarding text|notification"
    route_to: "ux_writing_knowledge.md"
    also_load: ["ux_interaction_patterns_knowledge.md"]
    weight: 0.85

  - pattern: "usability|heuristic|accessibility|UX review|design QA"
    route_to: "ux_quality_assurance_knowledge.md"
    also_load: ["validation_rules.md"]
    weight: 0.9

  - pattern: "wallet|token swap|DeFi|NFT|blockchain|gas|transaction"
    route_to: "crypto_ux_patterns_knowledge.md"
    also_load: ["ux_interaction_patterns_knowledge.md", "crypto_audience_intelligence_knowledge.md"]
    weight: 0.95

  - pattern: "AI interface|chatbot|copilot|agent UI|LLM|prompt|streaming|conversational"
    route_to: "ai_agent_ux_patterns_knowledge.md"
    also_load: ["ux_interaction_patterns_knowledge.md", "ux_writing_knowledge.md"]
    weight: 0.95

  - pattern: "UX decision|scoring|evaluation|framework selection"
    route_to: "ux_decision_engine_knowledge.md"
    also_load: []
    weight: 0.8
```

## Multi-Type Resolution
When multiple types match, load the highest-weight match as primary. Load all matched types' supporting files. If weights are equal, prefer the more specific type (Type 5/6 over Type 1/2).

## Handoff to Design
If the task involves visual styling, after loading UX files, also consult `knowledge/design/STYLE_ROUTER.md` for style selection.

## Usage Protocol

1. Parse the incoming task description for trigger keywords.
2. Match against task_patterns in order of weight (highest first).
3. Load the primary file for the highest-weight match.
4. Load all supporting files from matched patterns.
5. If no pattern matches with confidence > 0.7, default to `ux_decision_engine_knowledge.md` for general UX guidance.
6. If the task spans both UX and visual design, complete the UX phase first, then hand off to the style router.

## File Dependency Graph

```
UX_ROUTER.md (this file)
├── ux_decision_engine_knowledge.md (general decision-making)
├── ux_information_architecture_knowledge.md (structure & navigation)
├── ux_interaction_patterns_knowledge.md (interactions & flows)
│   └── ai_agent_ux_patterns_knowledge.md (AI-specific interactions)
├── ux_writing_knowledge.md (content & copy)
├── ux_quality_assurance_knowledge.md (testing & validation)
│   └── knowledge/system/validation_rules.md (automated rules)
└── crypto_ux_patterns_knowledge.md (Web3-specific patterns)
    └── knowledge/design/crypto_audience_intelligence_knowledge.md
```

## Version
Last updated: 2026-03-20
Schema version: 2.0
