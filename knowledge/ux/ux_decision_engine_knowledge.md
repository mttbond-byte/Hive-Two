# UX Decision Engine Knowledge

## Purpose
This file provides systematic frameworks for making UX decisions. Use this when evaluating design alternatives, prioritizing UX improvements, or scoring interface options programmatically.

---

## 1. Decision Frameworks

### 1.1 Jobs-to-be-Done (JTBD) Framework

Every UX decision should trace back to a user job. Structure analysis as:

**Job Statement Format**: When [situation], I want to [motivation], so I can [expected outcome].

**Evaluation Criteria**:
- Does this design help the user complete their job faster?
- Does it reduce the cognitive load of the job?
- Does it eliminate steps in the job workflow?
- Does it prevent errors during job execution?

**Application Process**:
1. Identify the primary job the user is hiring the interface to do.
2. Map all functional, emotional, and social dimensions of the job.
3. Score each design option against how well it serves the job.
4. Prioritize options that serve underserved job dimensions.

### 1.2 Kano Model Classification

Classify each UX feature into one of five categories:

| Category | Description | If Present | If Absent |
|----------|-------------|------------|-----------|
| Must-Be | Basic expectations | No increase in satisfaction | Strong dissatisfaction |
| One-Dimensional | Performance features | Proportional satisfaction | Proportional dissatisfaction |
| Attractive | Delight features | Disproportionate satisfaction | No dissatisfaction |
| Indifferent | No impact either way | No change | No change |
| Reverse | Unwanted by some users | Dissatisfaction for segment | Satisfaction for segment |

**Decision Rule**: Always implement Must-Be first. Never ship without them. Allocate 60% effort to One-Dimensional, 25% to Attractive, 15% to exploring unknowns.

### 1.3 Effort/Impact Matrix

Score each UX option on two axes:

**Impact Score** (1-10):
- User reach: How many users does this affect? (1-3)
- Frequency: How often do users encounter this? (1-3)
- Severity: How painful is the current experience? (1-4)

**Effort Score** (1-10):
- Design complexity: (1-3)
- Engineering complexity: (1-4)
- Testing/QA requirements: (1-3)

**Quadrant Assignment**:
- High Impact, Low Effort: DO FIRST (Quick Wins)
- High Impact, High Effort: PLAN (Major Projects)
- Low Impact, Low Effort: FILL (Nice-to-Haves)
- Low Impact, High Effort: SKIP (Time Sinks)

---

## 2. Programmatic Scoring Functions

### 2.1 UX Option Scoring Rubric

```json
{
  "scoring_rubric": {
    "version": "2.0",
    "dimensions": [
      {
        "name": "usability",
        "weight": 0.25,
        "criteria": [
          {"name": "learnability", "weight": 0.3, "scale": "1-5", "description": "How quickly can a new user accomplish basic tasks?"},
          {"name": "efficiency", "weight": 0.3, "scale": "1-5", "description": "How quickly can experienced users accomplish tasks?"},
          {"name": "memorability", "weight": 0.15, "scale": "1-5", "description": "How easily can users re-establish proficiency after absence?"},
          {"name": "error_prevention", "weight": 0.15, "scale": "1-5", "description": "How well does the design prevent errors?"},
          {"name": "error_recovery", "weight": 0.1, "scale": "1-5", "description": "How easily can users recover from errors?"}
        ]
      },
      {
        "name": "accessibility",
        "weight": 0.20,
        "criteria": [
          {"name": "perceivable", "weight": 0.25, "scale": "1-5", "description": "Can all users perceive the content?"},
          {"name": "operable", "weight": 0.25, "scale": "1-5", "description": "Can all users operate the interface?"},
          {"name": "understandable", "weight": 0.25, "scale": "1-5", "description": "Is the interface understandable to all users?"},
          {"name": "robust", "weight": 0.25, "scale": "1-5", "description": "Is the interface robust across assistive technologies?"}
        ]
      },
      {
        "name": "desirability",
        "weight": 0.15,
        "criteria": [
          {"name": "visual_appeal", "weight": 0.4, "scale": "1-5", "description": "Is the design visually appealing?"},
          {"name": "brand_alignment", "weight": 0.3, "scale": "1-5", "description": "Does it align with brand identity?"},
          {"name": "emotional_response", "weight": 0.3, "scale": "1-5", "description": "Does it evoke the desired emotional response?"}
        ]
      },
      {
        "name": "findability",
        "weight": 0.15,
        "criteria": [
          {"name": "navigation_clarity", "weight": 0.4, "scale": "1-5", "description": "Can users find what they need?"},
          {"name": "information_scent", "weight": 0.3, "scale": "1-5", "description": "Do labels and cues guide users effectively?"},
          {"name": "search_effectiveness", "weight": 0.3, "scale": "1-5", "description": "Does search return relevant results?"}
        ]
      },
      {
        "name": "credibility",
        "weight": 0.10,
        "criteria": [
          {"name": "trustworthiness", "weight": 0.5, "scale": "1-5", "description": "Does the interface feel trustworthy?"},
          {"name": "professionalism", "weight": 0.5, "scale": "1-5", "description": "Does it convey competence?"}
        ]
      },
      {
        "name": "performance",
        "weight": 0.15,
        "criteria": [
          {"name": "perceived_speed", "weight": 0.4, "scale": "1-5", "description": "Does the interface feel fast?"},
          {"name": "responsiveness", "weight": 0.3, "scale": "1-5", "description": "Does it respond to input promptly?"},
          {"name": "reliability", "weight": 0.3, "scale": "1-5", "description": "Does it work consistently without failure?"}
        ]
      }
    ],
    "scoring_formula": "total = sum(dimension.weight * sum(criterion.weight * criterion.score for criterion in dimension.criteria) for dimension in dimensions)",
    "thresholds": {
      "ship": 4.0,
      "acceptable": 3.0,
      "needs_work": 2.0,
      "blocker": 1.0
    }
  }
}
```

### 2.2 Comparative Scoring Template

```json
{
  "comparison_template": {
    "options": [
      {
        "name": "Option A",
        "scores": {
          "usability": 0,
          "accessibility": 0,
          "desirability": 0,
          "findability": 0,
          "credibility": 0,
          "performance": 0
        },
        "total_weighted_score": 0,
        "notes": ""
      }
    ],
    "recommendation": "",
    "confidence": 0.0,
    "tradeoffs": []
  }
}
```

---

## 3. Heuristic Evaluation Criteria

### 3.1 Nielsen's 10 Heuristics (Applied to Modern Web)

1. **Visibility of system status**: Show loading states, progress indicators, connection status, sync status. For AI: show processing/thinking states.
2. **Match between system and real world**: Use natural language, familiar icons, domain-appropriate metaphors. For crypto: translate blockchain concepts to user language.
3. **User control and freedom**: Provide undo, back, cancel, escape hatches. For AI: allow editing prompts, regenerating responses, stopping generation.
4. **Consistency and standards**: Follow platform conventions, maintain internal consistency. For crypto: follow established wallet connection patterns.
5. **Error prevention**: Validate inputs, confirm destructive actions, use constraints. For crypto: simulate transactions, warn about high gas/slippage.
6. **Recognition rather than recall**: Show options, provide defaults, display recent items. For AI: show prompt suggestions, history.
7. **Flexibility and efficiency of use**: Support keyboard shortcuts, customization, expert modes. For AI: support prompt templates, saved workflows.
8. **Aesthetic and minimalist design**: Remove unnecessary elements, progressive disclosure. For crypto: simplify complex DeFi data progressively.
9. **Help users recognize, diagnose, and recover from errors**: Clear error messages, actionable recovery steps. For crypto: explain failed transaction reasons.
10. **Help and documentation**: Contextual help, tooltips, searchable docs. For AI: explain capabilities and limitations inline.

### 3.2 Additional Heuristics for AI/Crypto

11. **Transparency and explainability**: Users should understand why the AI made a recommendation or why a transaction behaves a certain way.
12. **Appropriate trust calibration**: The interface should neither over-promise nor under-promise AI/system capabilities.
13. **Graceful degradation**: When AI is unavailable or blockchain is congested, the interface should degrade gracefully.
14. **Security salience**: Security-critical information should be prominent without causing alert fatigue.
15. **Progressive complexity**: Start simple, reveal complexity as users demonstrate readiness.

---

## 4. User Segment Analysis Framework

### Segment Definition Template

```json
{
  "user_segment": {
    "name": "",
    "description": "",
    "demographics": {
      "tech_literacy": "low|medium|high",
      "domain_expertise": "novice|intermediate|expert",
      "usage_frequency": "daily|weekly|monthly|occasional",
      "primary_device": "mobile|desktop|tablet",
      "accessibility_needs": []
    },
    "goals": [],
    "pain_points": [],
    "jobs_to_be_done": [],
    "kano_expectations": {
      "must_be": [],
      "one_dimensional": [],
      "attractive": []
    },
    "design_implications": []
  }
}
```

### Segment Prioritization Scoring

Score each segment for prioritization:
- **Market size**: How large is this segment? (1-5)
- **Revenue potential**: How much value does this segment generate? (1-5)
- **Underserved level**: How poorly served is this segment currently? (1-5)
- **Strategic alignment**: How well does serving this segment align with product strategy? (1-5)

Priority Score = (market_size * 0.25) + (revenue_potential * 0.25) + (underserved_level * 0.3) + (strategic_alignment * 0.2)

---

## 5. UX Debt Priority Matrix

### Classification

| Severity | Description | SLA |
|----------|-------------|-----|
| P0 - Critical | Users cannot complete primary tasks. Accessibility violations. Data loss risk. | Fix before next release |
| P1 - High | Significant friction in common workflows. Major inconsistencies. | Fix within current sprint |
| P2 - Medium | Minor friction, cosmetic issues in common paths. Missing feedback states. | Fix within current quarter |
| P3 - Low | Edge case issues, minor polish, nice-to-have improvements. | Backlog, address opportunistically |

### UX Debt Scoring

```json
{
  "ux_debt_item": {
    "id": "",
    "description": "",
    "severity": "P0|P1|P2|P3",
    "affected_users_percent": 0,
    "frequency": "every_session|daily|weekly|rare",
    "workaround_exists": false,
    "fix_effort_days": 0,
    "debt_score": 0,
    "formula": "debt_score = severity_weight * affected_users_percent * frequency_weight / fix_effort_days",
    "severity_weights": {"P0": 10, "P1": 7, "P2": 4, "P3": 1},
    "frequency_weights": {"every_session": 4, "daily": 3, "weekly": 2, "rare": 1}
  }
}
```

---

## 6. Decision Documentation Template

Every significant UX decision should be documented:

```markdown
## Decision Record: [Title]

**Date**: [YYYY-MM-DD]
**Decision Maker**: [Agent/Human]
**Status**: [Proposed | Accepted | Deprecated]

### Context
What is the UX problem or opportunity?

### Options Considered
| Option | Pros | Cons | Score |
|--------|------|------|-------|
| A | | | |
| B | | | |
| C | | | |

### Decision
Which option was selected and why?

### Scoring Breakdown
[Include programmatic scores from the rubric above]

### Consequences
What are the expected outcomes? What tradeoffs are we accepting?

### Validation Plan
How will we verify this decision was correct? What metrics will we track?
```

---

## 7. Framework Selection Guide

Use this to decide WHICH framework to apply:

| Situation | Recommended Framework | Reason |
|-----------|----------------------|--------|
| Choosing between 2-3 design options | Effort/Impact Matrix + Scoring Rubric | Quick comparative analysis |
| Defining feature priority for a release | Kano Model | Ensures must-haves are covered first |
| Understanding user needs deeply | JTBD | Focuses on outcomes, not features |
| Auditing an existing interface | Heuristic Evaluation | Systematic coverage of known issues |
| Prioritizing a backlog of UX issues | UX Debt Priority Matrix | Quantified prioritization |
| Evaluating for a specific user segment | Segment Analysis + Scoring Rubric | Targeted evaluation |

---

## 8. Agent Application Protocol

When applying this decision engine programmatically:

1. **Identify the decision type** from the framework selection guide.
2. **Load the appropriate scoring rubric** from the JSON templates above.
3. **Score each option** against the rubric dimensions.
4. **Calculate weighted totals** using the provided formulas.
5. **Compare against thresholds** (ship: 4.0+, acceptable: 3.0+, needs_work: 2.0+, blocker: below 2.0).
6. **Document the decision** using the decision record template.
7. **Flag any dimension scoring below 2.0** as a blocker regardless of total score.
8. **Report confidence level** based on how much information was available for scoring.

### Confidence Calibration

- **High confidence (0.8-1.0)**: All dimensions scored with evidence. User research data available.
- **Medium confidence (0.5-0.79)**: Most dimensions scored. Some assumptions made.
- **Low confidence (0.2-0.49)**: Many assumptions. Limited user data. Recommend validation.
- **Insufficient (below 0.2)**: Do not proceed. Gather more information first.

---

## Version
Last updated: 2026-03-20
Schema version: 2.0
