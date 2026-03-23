# UX Quality Assurance Knowledge

## Purpose
This file provides checklists, evaluation frameworks, and testing protocols for ensuring UX quality. Use when auditing an interface, preparing for launch, or systematically evaluating design quality.

**Cross-reference**: For automated validation rules and programmatic scoring, see `knowledge/system/validation_rules.md`.

---

## 1. Heuristic Evaluation Checklist

### 1.1 Nielsen's 10 Heuristics (Applied to Modern Web)

Rate each heuristic on a severity scale: 0 (not a problem) to 4 (usability catastrophe).

#### H1: Visibility of System Status

- [ ] Loading states are shown for all asynchronous operations.
- [ ] Progress indicators appear for operations longer than 1 second.
- [ ] Current location is indicated in navigation (active states, breadcrumbs).
- [ ] Form submission status is clearly communicated (saving, saved, error).
- [ ] Connection status is shown when relevant (offline, syncing, real-time).
- [ ] File upload progress shows percentage and estimated time remaining.
- [ ] Background processes are surfaced without being intrusive.

**Severity**: ___ / 4

#### H2: Match Between System and Real World

- [ ] Labels use user language, not developer/system terminology.
- [ ] Icons follow established conventions (trash for delete, gear for settings).
- [ ] Metaphors are consistent and culturally appropriate.
- [ ] Information is presented in a natural and logical order.
- [ ] Date, time, and number formats match user locale.
- [ ] Domain-specific terms are used correctly for the target audience.

**Severity**: ___ / 4

#### H3: User Control and Freedom

- [ ] Undo is available for destructive or significant actions.
- [ ] Back button works correctly and predictably.
- [ ] Users can cancel long-running operations.
- [ ] Modal dialogs have clear exit options (X, Escape, click outside).
- [ ] Multi-step flows allow backward navigation.
- [ ] Users can exit any flow without losing unrelated work.
- [ ] "Are you sure?" confirmations exist for irreversible actions.

**Severity**: ___ / 4

#### H4: Consistency and Standards

- [ ] Same action has the same label everywhere.
- [ ] Visual patterns are consistent (buttons, cards, forms all follow one style).
- [ ] Platform conventions are followed (link style, form behavior, scroll behavior).
- [ ] Terminology is consistent throughout the product.
- [ ] Spacing and layout follow a consistent grid system.
- [ ] Icon usage is consistent (same icon = same meaning everywhere).

**Severity**: ___ / 4

#### H5: Error Prevention

- [ ] Destructive actions require confirmation.
- [ ] Form inputs have appropriate constraints (type, min/max, pattern).
- [ ] Real-time validation catches errors before submission.
- [ ] Smart defaults reduce the chance of wrong input.
- [ ] Dangerous settings are separated or gated behind additional confirmation.
- [ ] Autocomplete and suggestions reduce input errors.

**Severity**: ___ / 4

#### H6: Recognition Rather Than Recall

- [ ] Navigation options are visible, not hidden behind menus-of-menus.
- [ ] Recent items and history are easily accessible.
- [ ] Form fields show expected formats with examples.
- [ ] Search suggestions and autocomplete are provided.
- [ ] Related actions are grouped visually.
- [ ] Context is maintained across page transitions.

**Severity**: ___ / 4

#### H7: Flexibility and Efficiency of Use

- [ ] Keyboard shortcuts are available for frequent actions.
- [ ] Power-user features exist without cluttering the beginner experience.
- [ ] Frequently used items are prioritized (recent, favorites, pinned).
- [ ] Bulk actions are available for list/table views.
- [ ] Customization options exist (layout, density, defaults).
- [ ] Search/command palette provides fast access to any feature.

**Severity**: ___ / 4

#### H8: Aesthetic and Minimalist Design

- [ ] Each page has a clear visual hierarchy with one primary focus.
- [ ] No unnecessary information competes for attention.
- [ ] Whitespace is used effectively to reduce visual noise.
- [ ] Progressive disclosure hides complexity until needed.
- [ ] Decorative elements don't interfere with functionality.
- [ ] Content density is appropriate for the use case.

**Severity**: ___ / 4

#### H9: Help Users Recognize, Diagnose, and Recover from Errors

- [ ] Error messages are written in plain language.
- [ ] Error messages identify the specific problem.
- [ ] Error messages suggest a constructive solution.
- [ ] Form errors are shown next to the relevant field.
- [ ] Multiple errors are summarized with links to each.
- [ ] Error states provide a clear path to recovery.

**Severity**: ___ / 4

#### H10: Help and Documentation

- [ ] Contextual help (tooltips, inline hints) is available for complex features.
- [ ] A help center or FAQ is accessible from within the product.
- [ ] Search works within help content.
- [ ] Onboarding tours introduce key features to new users.
- [ ] Contact support is accessible without leaving the product.
- [ ] Documentation is up to date with current features.

**Severity**: ___ / 4

### 1.2 Severity Rating Scale

| Rating | Description | Impact | Action |
|--------|-------------|--------|--------|
| 0 | Not a usability problem | None | None |
| 1 | Cosmetic problem only | Minimal | Fix if time permits |
| 2 | Minor usability problem | Low-moderate | Schedule fix |
| 3 | Major usability problem | Significant | Fix before release |
| 4 | Usability catastrophe | Critical | Must fix immediately |

### 1.3 Heuristic Evaluation Summary Score

```json
{
  "heuristic_evaluation": {
    "evaluator": "",
    "date": "",
    "product": "",
    "scores": {
      "H1_visibility": 0,
      "H2_real_world_match": 0,
      "H3_user_control": 0,
      "H4_consistency": 0,
      "H5_error_prevention": 0,
      "H6_recognition": 0,
      "H7_flexibility": 0,
      "H8_minimalist_design": 0,
      "H9_error_recovery": 0,
      "H10_help": 0
    },
    "total_issues": 0,
    "critical_issues": 0,
    "overall_severity": 0.0,
    "recommendation": "ship|fix_first|major_revision"
  }
}
```

---

## 2. Accessibility Checklist (WCAG 2.1 AA)

### 2.1 Perceivable

- [ ] All images have appropriate alt text (descriptive for informational, empty for decorative).
- [ ] Color is not the only means of conveying information (use icons, text, patterns too).
- [ ] Text has a minimum contrast ratio of 4.5:1 (3:1 for large text, 18px+ bold or 24px+).
- [ ] UI components and graphical objects have 3:1 contrast ratio against background.
- [ ] Text can be resized to 200% without loss of content or functionality.
- [ ] Content reflows at 320px viewport width without horizontal scrolling.
- [ ] Audio/video has captions and/or transcripts.
- [ ] No content flashes more than 3 times per second.
- [ ] Content orientation is not restricted to portrait or landscape only.

### 2.2 Operable

- [ ] All functionality is accessible via keyboard.
- [ ] Keyboard focus order follows a logical sequence.
- [ ] Focus indicators are visible (minimum 2px outline, 3:1 contrast).
- [ ] No keyboard traps exist (user can always Tab/Escape out).
- [ ] Skip navigation link is available.
- [ ] Page titles are descriptive and unique.
- [ ] Link purpose is clear from link text (or link text + context).
- [ ] Multiple ways to reach each page (nav, search, site map).
- [ ] Touch targets are at least 44x44px.
- [ ] Dragging actions have non-dragging alternatives.
- [ ] Timeout warnings allow users to extend time.

### 2.3 Understandable

- [ ] Page language is declared in HTML (`lang` attribute).
- [ ] Navigation is consistent across pages.
- [ ] Components that look the same behave the same.
- [ ] Form labels are associated with inputs programmatically.
- [ ] Error identification is specific and descriptive.
- [ ] Error suggestions are provided when possible.
- [ ] Error prevention exists for legal/financial/data-altering submissions (confirm, review, reversible).

### 2.4 Robust

- [ ] HTML is valid and well-formed.
- [ ] ARIA attributes are used correctly (roles, states, properties).
- [ ] Custom components have appropriate ARIA roles and keyboard interaction.
- [ ] Name, role, and value are programmatically determinable for all UI components.
- [ ] Status messages are communicated to assistive technologies (aria-live regions).

### 2.5 Automated Testing Tools

Run these tools as part of every QA cycle:

| Tool | Purpose | Integration |
|------|---------|-------------|
| axe-core | Automated accessibility testing | Browser extension, CI/CD |
| Lighthouse | Performance + accessibility audit | Chrome DevTools, CI/CD |
| WAVE | Visual accessibility evaluation | Browser extension |
| Pa11y | CLI accessibility testing | CI/CD pipeline |
| Screen reader testing | Manual verification | VoiceOver (Mac), NVDA (Windows), TalkBack (Android) |

---

## 3. Performance UX Checklist (Core Web Vitals)

### 3.1 Thresholds

| Metric | Good | Needs Improvement | Poor |
|--------|------|-------------------|------|
| LCP (Largest Contentful Paint) | < 2.5s | 2.5-4.0s | > 4.0s |
| INP (Interaction to Next Paint) | < 200ms | 200-500ms | > 500ms |
| CLS (Cumulative Layout Shift) | < 0.1 | 0.1-0.25 | > 0.25 |
| FCP (First Contentful Paint) | < 1.8s | 1.8-3.0s | > 3.0s |
| TTFB (Time to First Byte) | < 800ms | 800-1800ms | > 1800ms |

### 3.2 Performance UX Rules

- [ ] Above-the-fold content loads within 1.5 seconds on 4G.
- [ ] Interactions respond within 100ms (visual feedback within 50ms).
- [ ] Layout does not shift after initial paint (reserve space for images, ads, dynamic content).
- [ ] Images are lazy-loaded below the fold.
- [ ] Fonts are preloaded or use `font-display: swap`.
- [ ] Critical CSS is inlined; non-critical CSS is deferred.
- [ ] JavaScript is code-split and loaded on demand.
- [ ] API calls are cached where appropriate.
- [ ] Optimistic UI updates are used for common actions.
- [ ] Skeleton screens appear within 200ms of page load.

### 3.3 Perceived Performance Patterns

| Technique | Effect | When to Use |
|-----------|--------|-------------|
| Skeleton screens | Interface feels faster | Page loads, data fetching |
| Optimistic updates | Actions feel instant | Likes, saves, toggles, simple mutations |
| Progressive image loading | Content appears immediately | Image-heavy pages |
| Prefetching | Next page loads instantly | Predictable navigation paths |
| Streaming SSR | Content appears progressively | Server-rendered pages |

---

## 4. Cross-Device Testing Matrix

### 4.1 Minimum Testing Matrix

| Device Type | Browsers | Screen Sizes | Priority |
|------------|----------|--------------|----------|
| Desktop (Mac) | Chrome, Safari, Firefox | 1440px, 1920px | P1 |
| Desktop (Windows) | Chrome, Edge, Firefox | 1366px, 1920px | P1 |
| Mobile (iOS) | Safari, Chrome | iPhone SE (375px), iPhone 15 (393px) | P1 |
| Mobile (Android) | Chrome | Pixel (412px), Samsung Galaxy (360px) | P1 |
| Tablet (iPad) | Safari | iPad (810px), iPad Pro (1024px) | P2 |
| Tablet (Android) | Chrome | Generic 800px tablet | P3 |

### 4.2 Responsive Breakpoint Testing

Test at these exact widths to catch breakpoint issues:

| Width | Represents | Check |
|-------|-----------|-------|
| 320px | Smallest supported mobile | Nothing overflows or overlaps |
| 375px | Standard iPhone | Primary mobile experience |
| 414px | Larger phones | Layout adjusts appropriately |
| 768px | Tablet portrait / breakpoint | Navigation mode switches correctly |
| 1024px | Tablet landscape / small desktop | Layout transitions to desktop |
| 1280px | Standard desktop | Full desktop experience |
| 1440px | Large desktop | Content doesn't stretch awkwardly |
| 1920px | Full HD monitor | Layout is centered or max-width constrained |

### 4.3 Device-Specific Checks

- [ ] iOS Safari: Fixed position elements work correctly.
- [ ] iOS Safari: Input zoom doesn't occur (font-size >= 16px on inputs).
- [ ] Android Chrome: Virtual keyboard doesn't obscure inputs.
- [ ] All mobile: Touch targets are at least 44px.
- [ ] All mobile: Horizontal scrolling doesn't occur unintentionally.
- [ ] All tablet: Both orientations work correctly.
- [ ] Desktop: Hover states exist and function.
- [ ] Desktop: Right-click context is not broken by custom handlers.

---

## 5. Usability Testing Script Template

### 5.1 Test Structure

```
Duration: 30-45 minutes per participant
Participants: 5-8 per round (identifies ~80% of usability issues)
Recording: Screen + audio (with consent)

INTRODUCTION (3 min)
"Thank you for participating. We're testing the [product], not you.
There are no wrong answers. Think aloud as you go — tell us what
you're thinking, what you expect, and what confuses you.
We may ask follow-up questions. You can stop at any time."

PRE-TEST QUESTIONS (3 min)
- How would you describe your experience with [domain]?
- What tools do you currently use for [relevant task]?
- On a scale of 1-5, how comfortable are you with [relevant technology]?

TASK SCENARIOS (20-30 min)
[See task format below]

POST-TEST QUESTIONS (5 min)
- What was most confusing?
- What was easiest?
- Would you use this product? Why or why not?
- On a scale of 1-10, how easy was this to use?
- Any other thoughts?
```

### 5.2 Task Scenario Format

```
TASK [N]: [Task Name]
Scenario: "Imagine you are [context]. You want to [goal]."
Starting point: [URL or screen]
Success criteria: [What completion looks like]
Time limit: [X minutes]

Observe:
- Path taken (expected vs. actual)
- Hesitation points
- Errors encountered
- Questions asked
- Emotional reactions
```

### 5.3 Metrics to Capture

| Metric | How to Measure | Target |
|--------|---------------|--------|
| Task completion rate | % of participants who complete the task | > 80% |
| Time on task | Seconds from start to completion | Varies by task |
| Error rate | Number of errors per task | < 2 per task |
| Satisfaction (SUS) | System Usability Scale score | > 68 (above average) |
| Net Promoter Score | "How likely to recommend?" (0-10) | > 30 |

---

## 6. Bug Classification for UX Issues

### 6.1 Severity Levels

| Severity | Description | Examples | SLA |
|----------|-------------|---------|-----|
| S1 - Critical | Blocks primary user tasks. Data loss. Security issue. | Cannot submit form. Cannot sign in. Layout completely broken. | Fix within 24 hours |
| S2 - Major | Significant degradation of experience. Workaround exists but is painful. | Confusing flow causes high drop-off. Missing error messages. Key feature unusable on mobile. | Fix within current sprint |
| S3 - Minor | Noticeable issue but users can complete tasks. | Slight misalignment. Inconsistent label. Slow animation. | Fix within current quarter |
| S4 - Cosmetic | Polish issue. Only noticed by detail-oriented users. | 1px spacing off. Slightly wrong shade. Minor hover state issue. | Backlog |

### 6.2 UX Bug Report Template

```
Title: [Brief description]
Severity: S1 / S2 / S3 / S4
Type: Usability / Accessibility / Visual / Performance / Content
Device: [Browser, OS, viewport]
Steps to reproduce:
1. [Step]
2. [Step]
3. [Step]
Expected behavior: [What should happen]
Actual behavior: [What happens]
Screenshot/Video: [Attached]
Affected users: [Estimated percentage or segments]
Workaround: [If any]
```

---

## 7. Design QA Checklist

### 7.1 Spacing and Layout

- [ ] Spacing follows the design system's spacing scale (4px or 8px base).
- [ ] Content is aligned to grid.
- [ ] Consistent padding within similar components.
- [ ] No unintentional spacing differences between similar elements.
- [ ] Responsive breakpoints match design specifications.

### 7.2 Typography

- [ ] Correct font family applied everywhere.
- [ ] Font sizes match the type scale.
- [ ] Font weights are correct (not browser-approximated bold).
- [ ] Line height is appropriate (1.4-1.6 for body, 1.1-1.3 for headings).
- [ ] Letter spacing matches design.
- [ ] No orphans or widows in critical text.
- [ ] Text truncation uses ellipsis where needed.
- [ ] Maximum line width is 60-75 characters for readability.

### 7.3 Color

- [ ] Colors match the design system palette exactly.
- [ ] No hardcoded colors outside the palette.
- [ ] Dark mode colors are intentional (not just inverted).
- [ ] Semantic colors are used correctly (error = red, success = green, warning = amber).
- [ ] Contrast ratios pass WCAG AA.
- [ ] Color-blind safe (information not conveyed by color alone).

### 7.4 Iconography

- [ ] Icons are from the same set (consistent style, weight, size).
- [ ] Icon size follows the system scale.
- [ ] Icons have appropriate padding/touch targets.
- [ ] Icon-only buttons have aria-labels.
- [ ] Icons use currentColor for flexible theming.

### 7.5 Interactive States

- [ ] All buttons have hover, focus, active, disabled states.
- [ ] All form inputs have default, focus, filled, error, disabled states.
- [ ] All links have hover and focus states.
- [ ] Focus rings are visible and consistent.
- [ ] Disabled elements have reduced opacity and no pointer events.

---

## 8. Automated Validation Rules Integration

### 8.1 Connecting to Programmatic Scoring

Use the scoring rubric from `ux_decision_engine_knowledge.md` Section 2.1 to evaluate QA findings:

```json
{
  "qa_scoring_integration": {
    "process": [
      "1. Complete all checklists in this file",
      "2. Count issues by severity",
      "3. Apply the scoring formula below",
      "4. Compare against thresholds",
      "5. Generate pass/fail recommendation"
    ],
    "formula": {
      "quality_score": "10 - (S1_count * 3) - (S2_count * 1.5) - (S3_count * 0.5) - (S4_count * 0.1)",
      "minimum_to_ship": 7.0,
      "minimum_acceptable": 5.0,
      "thresholds": {
        "excellent": "9.0-10.0",
        "good": "7.0-8.9",
        "acceptable": "5.0-6.9",
        "needs_work": "3.0-4.9",
        "do_not_ship": "below 3.0"
      }
    },
    "hard_blockers": [
      "Any S1 issue blocks shipping",
      "More than 3 S2 issues blocks shipping",
      "Any WCAG A violation blocks shipping",
      "LCP > 4.0s blocks shipping",
      "CLS > 0.25 blocks shipping"
    ]
  }
}
```

### 8.2 Automated Checks to Run

These checks can be run programmatically in CI/CD or as part of a build process:

| Check | Tool | Threshold | Blocking |
|-------|------|-----------|----------|
| Accessibility violations | axe-core | 0 critical, 0 serious | Yes |
| Lighthouse performance | Lighthouse CI | Score >= 90 | Yes |
| Lighthouse accessibility | Lighthouse CI | Score >= 95 | Yes |
| Broken links | linkchecker | 0 broken links | Yes |
| Console errors | Playwright/Cypress | 0 uncaught errors | Yes |
| Visual regression | Percy/Chromatic | < 0.1% pixel diff | No (review) |
| Bundle size | webpack-bundle-analyzer | < budget | Yes |
| Contrast ratios | axe-core | AA compliant | Yes |
| HTML validation | W3C validator | 0 errors | No |
| Responsive overflow | Custom script | No horizontal scroll at 320px+ | Yes |

### 8.3 QA Report Template

```json
{
  "qa_report": {
    "project": "",
    "version": "",
    "date": "",
    "evaluator": "",
    "summary": {
      "total_issues": 0,
      "by_severity": {"S1": 0, "S2": 0, "S3": 0, "S4": 0},
      "by_type": {"usability": 0, "accessibility": 0, "visual": 0, "performance": 0, "content": 0},
      "quality_score": 0.0,
      "recommendation": "ship|fix_first|major_revision"
    },
    "automated_checks": {
      "accessibility_score": 0,
      "performance_score": 0,
      "seo_score": 0,
      "best_practices_score": 0,
      "visual_regressions": 0
    },
    "heuristic_scores": {
      "H1": 0, "H2": 0, "H3": 0, "H4": 0, "H5": 0,
      "H6": 0, "H7": 0, "H8": 0, "H9": 0, "H10": 0
    },
    "issues": [],
    "blockers": [],
    "sign_off": false
  }
}
```

---

## 9. Pre-Launch QA Workflow

### 9.1 Sequence

1. **Automated checks** (CI/CD): Accessibility, performance, broken links, console errors.
2. **Design QA** (manual): Spacing, typography, color, interactive states.
3. **Heuristic evaluation** (manual): Full 10-heuristic review.
4. **Cross-device testing** (manual): Minimum testing matrix.
5. **Accessibility testing** (manual): Screen reader walkthrough, keyboard navigation.
6. **Content review** (manual): All copy is final, no placeholder text, no typos.
7. **Score calculation**: Apply the formula from Section 8.1.
8. **Decision**: Ship, fix first, or major revision.

### 9.2 Go/No-Go Criteria

**GO**: Quality score >= 7.0, zero S1 issues, maximum 2 S2 issues, all automated checks pass.

**FIX FIRST**: Quality score 5.0-6.9, or 1-3 S2 issues. Fix identified issues and re-test.

**NO-GO**: Quality score below 5.0, any S1 issue, more than 3 S2 issues, or any blocking automated check failure.

---

## Version
Last updated: 2026-03-20
Schema version: 2.0
