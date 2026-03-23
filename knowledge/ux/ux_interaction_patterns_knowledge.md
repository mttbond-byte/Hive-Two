# UX Interaction Patterns Knowledge

## Purpose
This file provides core interaction design patterns for web interfaces. Use when designing forms, navigation, feedback mechanisms, loading states, and other interactive elements.

**Cross-reference**: For AI-specific interaction patterns (streaming responses, prompt inputs, confidence displays), see `ai_agent_ux_patterns_knowledge.md`.

---

## 1. Form Design Patterns

### 1.1 Single-Column Forms

**When to use**: Most forms. Single-column is the default recommendation.

**Rules**:
- One field per row. Labels above inputs.
- Input width should reflect expected content length (email = full width, zip code = narrow).
- Group related fields with subtle visual separation (spacing or light dividers).
- Place the primary CTA at the bottom-left (left-to-right reading cultures), aligned with the form fields.
- Maximum 7 visible fields before considering multi-step.

### 1.2 Multi-Step Forms (Wizards)

**When to use**: Forms with 8+ fields, forms with conditional logic, processes requiring distinct phases (e.g., checkout, onboarding).

**Rules**:
- Show progress indicator (step count or progress bar).
- Allow backward navigation to previous steps.
- Validate each step before allowing forward progress.
- Save progress if the form is long (allow users to return later).
- Show a summary/review step before final submission.
- Keep step count to 3-5. Beyond 5, reconsider the information requirements.

**Step Progress Pattern**:
```
Step 1 of 4: Account Details    [====--------] 25%
[✓] Account  →  [2] Shipping  →  [ ] Payment  →  [ ] Review
```

### 1.3 Inline Validation

**Rules**:
- Validate on blur (when user leaves the field), not on every keystroke.
- Exception: Password strength can validate on keystroke.
- Show success confirmation for critical fields (email, username uniqueness).
- Error messages appear directly below the field, in red/error color.
- Success indicators appear as a checkmark icon within or beside the field.
- Never clear the user's input on validation error.
- Format for validation messages: "[Specific problem]. [How to fix it]."

**Validation Timing**:
| Event | Action |
|-------|--------|
| Focus | Show helper text/requirements if complex |
| Keystroke | Only for real-time feedback (password strength, character count) |
| Blur | Validate format, required, constraints |
| Submit | Validate all fields, scroll to first error |

### 1.4 Error Recovery

- Preserve all user input on error.
- Scroll to and focus the first error field.
- Show an error summary at the top of the form for multiple errors.
- Each error in the summary should link to the corresponding field.
- Provide specific, actionable error messages (not "Invalid input").
- For server errors, allow retry without re-entering data.

### 1.5 Form Field Types and When to Use Them

| Need | Pattern | When |
|------|---------|------|
| Free text, short | Text input | Names, emails, short answers |
| Free text, long | Textarea | Comments, descriptions, bio |
| One of few (2-5) | Radio buttons | Gender, plan selection |
| One of many (6+) | Select dropdown | Country, state |
| One of many with search | Combobox / searchable select | Timezone, currency |
| Multiple of few | Checkboxes | Interests, permissions |
| Multiple of many | Multi-select with chips | Tags, categories |
| Yes/No | Toggle switch | Settings, preferences |
| Date | Date picker | Birthdate, scheduling |
| Date range | Dual date picker | Booking, reporting |
| File | File upload with drag-and-drop | Documents, images |
| Number with precision | Number input with stepper | Quantity, age |
| Number range | Slider | Price range, volume |

---

## 2. Navigation Patterns

### 2.1 Top Navigation Bar

**When to use**: Most websites. Default choice for marketing sites and content-heavy products.

**Structure**:
```
[Logo]  [Nav Item 1]  [Nav Item 2]  [Nav Item 3]  [Nav Item 4]    [Search]  [CTA Button]  [Avatar]
```

**Rules**:
- Maximum 7 primary nav items.
- Logo links to home. Always.
- Active state clearly distinguishes current section.
- Sticky/fixed on scroll for long pages (but allow collapsing on scroll-down, reappearing on scroll-up).
- CTA button (if present) is visually distinct from nav items.

### 2.2 Sidebar Navigation

**When to use**: Dashboards, admin panels, tools with many sections, documentation.

**Structure**:
```
[Logo]
─────────────
[Section 1]
  [Subsection 1a]
  [Subsection 1b]
[Section 2]
  [Subsection 2a]
─────────────
[Settings]
[Help]
[User Menu]
```

**Rules**:
- Width: 240-280px expanded, 64-72px collapsed (icon-only).
- Allow collapsing to icon-only mode.
- Current page is highlighted.
- Sections can be collapsible accordions for deep hierarchy.
- Fixed position (does not scroll with content).
- On mobile: convert to hamburger menu or bottom sheet.

### 2.3 Bottom Tab Bar (Mobile)

**When to use**: Mobile apps and mobile-first web apps with 3-5 primary sections.

**Rules**:
- Maximum 5 tabs. Ideal: 3-4.
- Icons required. Labels recommended for clarity.
- Active tab has a distinct visual treatment (color, weight, or indicator).
- The most important action can be a FAB (floating action button) or center tab.
- Tabs should represent top-level destinations, not actions.
- Tapping the active tab scrolls to top or refreshes.

### 2.4 Command Palette (Cmd+K / Ctrl+K)

**When to use**: Developer tools, productivity apps, power-user interfaces. Increasingly expected in SaaS.

**Rules**:
- Trigger: Cmd+K (Mac) / Ctrl+K (Windows/Linux).
- Shows a modal search input with instant results.
- Results grouped by type (pages, actions, settings, recent).
- Keyboard navigable (arrow keys to select, Enter to activate).
- Show keyboard shortcut hints for common actions.
- Recent items and frequently used items appear first.
- Close on Esc or clicking outside.

**Cross-reference**: For AI-enhanced command palettes with natural language input, see `ai_agent_ux_patterns_knowledge.md` Section 4.

### 2.5 Breadcrumbs

See `ux_information_architecture_knowledge.md` Section 6 for detailed breadcrumb patterns.

---

## 3. Feedback Patterns

### 3.1 Toast Notifications

**When to use**: Non-critical confirmations, status updates that don't require action.

**Rules**:
- Position: Top-right or bottom-center.
- Auto-dismiss: 3-5 seconds for info/success, persist for errors and warnings.
- Include dismiss button (X).
- Stack multiple toasts vertically with spacing.
- Maximum 3 visible toasts. Queue additional ones.
- Include action link when relevant ("Undo", "View", "Retry").

**Types**:
| Type | Color | Icon | Auto-dismiss |
|------|-------|------|-------------|
| Success | Green | Checkmark | Yes, 4s |
| Info | Blue | Info circle | Yes, 5s |
| Warning | Yellow/Amber | Warning triangle | No |
| Error | Red | X circle | No |

### 3.2 Inline Feedback

**When to use**: Contextual feedback tied to a specific element or action.

**Rules**:
- Appears directly next to or below the relevant element.
- Does not push layout (use absolute/fixed positioning or reserved space).
- Includes icon + text for accessibility.
- For form fields: appears below the input.
- For actions: appears near the trigger button.

### 3.3 Modal Confirmations

**When to use**: Destructive actions, irreversible changes, high-impact decisions.

**Rules**:
- Title clearly states the action: "Delete this project?"
- Body explains consequences: "This will permanently delete 47 files. This cannot be undone."
- Primary button matches the action: "Delete Project" (not "OK" or "Confirm").
- Destructive primary button uses red/danger color.
- Secondary button: "Cancel" (always available).
- For extra-critical: require typing confirmation text (e.g., project name).
- Close on Esc or clicking backdrop (but NOT if it triggers the destructive action).

### 3.4 Snackbar (Material-Style)

**When to use**: Lightweight, temporary messages with optional single action.

**Rules**:
- Position: Bottom-center.
- Single line of text + optional action.
- Auto-dismiss: 4-6 seconds.
- Only one snackbar visible at a time.
- Action should be terse: "Undo", "Retry", "View".

---

## 4. Loading States

### 4.1 Skeleton Screens

**When to use**: Content-heavy pages where layout is predictable.

**Rules**:
- Match the actual content layout (same shapes, sizes, positions).
- Use subtle pulse animation (not spinning).
- Show skeleton for 200ms minimum to avoid flicker.
- Replace skeleton elements individually as data loads (progressive rendering).
- Color: Light gray (#E5E7EB) with shimmer animation.

### 4.2 Spinners

**When to use**: Small, contained actions (button clicks, icon-sized areas).

**Rules**:
- Size proportional to the context (16px in buttons, 24px inline, 48px full-page).
- For buttons: replace button text with spinner, maintain button dimensions.
- Add "Loading..." text for screen readers.
- Show after 200ms delay to avoid flicker for fast operations.

### 4.3 Progress Bars

**When to use**: Operations with known duration or measurable progress.

**Rules**:
- Determinate (known progress): Show percentage or fraction (3 of 7).
- Indeterminate (unknown duration): Use animated bar without percentage.
- Include text description of current operation.
- For multi-step: show step labels.
- Never let progress go backward.
- If stuck, show "Still working..." after 10 seconds.

### 4.4 Shimmer Effect

**When to use**: Image placeholders, card grids, list items.

**Rules**:
- Gradient animation moving left to right.
- Duration: 1.5-2 seconds per cycle.
- Match the background color of the content area.
- Combine with skeleton shapes for best effect.

### 4.5 Loading State Decision Matrix

| Scenario | Pattern | Notes |
|----------|---------|-------|
| Page initial load | Skeleton | Shows layout structure |
| Button action (< 2s expected) | Button spinner | Keeps context clear |
| File upload | Progress bar (determinate) | Shows actual progress |
| Search / API call | Inline spinner | Near the trigger |
| Image loading | Shimmer placeholder | Matches image dimensions |
| Long operation (> 10s) | Progress bar + description | Explain what's happening |
| Background sync | Subtle indicator (header/footer) | Non-intrusive |

**Cross-reference**: For AI streaming response loading patterns, see `ai_agent_ux_patterns_knowledge.md` Section 3.

---

## 5. Empty States

### 5.1 First-Use Empty State

**When to use**: User has just signed up or entered a new section for the first time.

**Content Formula**:
1. **Illustration or icon**: Visually represents the feature.
2. **Headline**: Describes the value of this section.
3. **Description**: Brief explanation (1-2 sentences) of what this area does.
4. **Primary CTA**: The first action to populate this section.
5. **Optional secondary link**: Learn more, watch tutorial, see examples.

**Example**:
```
[Illustration of organized tasks]
"Organize your work with projects"
Create a project to group related tasks, set deadlines, and collaborate with your team.
[+ Create your first project]
Learn how projects work →
```

### 5.2 No-Results Empty State

**Content Formula**:
1. Acknowledge the search/filter attempt.
2. Suggest corrections or alternatives.
3. Offer to clear filters or broaden search.
4. Provide a creation CTA if applicable.

### 5.3 Error Empty State

**Content Formula**:
1. State what went wrong (without technical jargon).
2. Explain what the user can do.
3. Provide retry action.
4. Offer fallback navigation.

---

## 6. Drag and Drop Patterns

### 6.1 Implementation Rules

- **Affordance**: Draggable items must have a visible drag handle (grip icon) or clear visual cue.
- **Feedback during drag**: Show a semi-transparent ghost of the item following the cursor.
- **Drop targets**: Highlight valid drop zones. Dim invalid zones.
- **Drop indicator**: Show a line or highlight where the item will land.
- **Undo**: Always provide undo after rearranging.
- **Keyboard alternative**: Provide arrow key reordering with screen reader announcements.
- **Touch**: Require long-press to initiate drag on touch devices to avoid conflict with scrolling.

### 6.2 Common Drag-and-Drop Contexts

| Context | Pattern |
|---------|---------|
| List reordering | Vertical drag with insertion line |
| Kanban board | Card drag between columns |
| File upload | Drop zone with dashed border and "Drop files here" text |
| Layout builder | Component drag from palette to canvas |
| Image reordering | Grid drag with position swapping |

---

## 7. Infinite Scroll vs. Pagination

### 7.1 Decision Framework

| Factor | Infinite Scroll | Pagination |
|--------|----------------|------------|
| Content type | Feed, social, discovery | Catalog, search results, data tables |
| User goal | Browsing, exploration | Finding specific items |
| SEO needed | No (or with URL tricks) | Yes (each page is indexable) |
| Footer access | Difficult | Easy |
| Performance | Watch memory usage | Predictable |
| Accessibility | Harder (focus management) | Easier |

### 7.2 Infinite Scroll Rules

- Show a loading indicator at the bottom when fetching more items.
- Provide a "Back to top" button after scrolling past 2 viewports.
- Maintain scroll position on back navigation (critical UX issue).
- Load in batches of 10-25 items.
- Provide an estimated total when possible ("Showing 50 of ~2,400 results").
- Consider "Load more" button as a hybrid approach.

### 7.3 Pagination Rules

- Show current page and total pages.
- Provide first, previous, next, last controls.
- Show 5-7 page numbers with ellipsis for large sets.
- Default to 10-25 items per page with user-adjustable option.
- URL should reflect current page for shareability and back-button support.
- Announce page changes to screen readers.

---

## 8. Responsive Interaction Adaptations

### 8.1 Touch vs. Pointer Adaptations

| Interaction | Pointer (Desktop) | Touch (Mobile) |
|------------|-------------------|----------------|
| Hover | Supported (tooltips, previews) | Not available; use tap or long-press |
| Right-click | Context menu | Long-press context menu |
| Drag and drop | Direct manipulation | Long-press to initiate; simplify where possible |
| Text selection | Click and drag | Long-press to select |
| Hover states | Show on hover | Show on first tap (or remove) |
| Target size | Minimum 24px | Minimum 44px (WCAG), 48px recommended |

### 8.2 Gesture Patterns (Mobile)

| Gesture | Common Usage |
|---------|-------------|
| Swipe left/right | Delete, archive, navigate between tabs/views |
| Swipe down | Pull-to-refresh |
| Pinch | Zoom images/maps |
| Long press | Context menu, drag initiation, selection mode |
| Double tap | Zoom in, like/favorite |

**Rules**:
- Always provide a visible button alternative for gesture-based actions.
- Show a tutorial or hint for non-obvious gestures on first use.
- Respect platform conventions (iOS swipe-back, Android back button).

---

## 9. State Management for UI

### 9.1 Component States

Every interactive component should define these states:

| State | Description | Visual Treatment |
|-------|-------------|-----------------|
| Default | Resting state | Standard appearance |
| Hover | Pointer over element | Slight elevation, color shift, cursor change |
| Focus | Keyboard focus | Visible focus ring (2px+ outline) |
| Active / Pressed | Being clicked/tapped | Depressed appearance, darker shade |
| Disabled | Not available | Reduced opacity (0.5), no pointer events, cursor: not-allowed |
| Loading | Action in progress | Spinner replaces content, disabled interaction |
| Error | Validation failure | Red border, error icon, error message |
| Success | Validation pass | Green border/icon (brief) |
| Selected | Currently chosen | Highlight, checkmark, or filled state |
| Dragging | Being dragged | Semi-transparent, elevated shadow |

### 9.2 Page-Level States

Every page/view should handle:

1. **Loading**: Skeleton or spinner on first load.
2. **Empty**: Appropriate empty state based on context.
3. **Partial**: Some data loaded, some still loading.
4. **Loaded**: Full content displayed.
5. **Error**: Failed to load, with retry.
6. **Offline**: No connection, with cached data or offline message.
7. **Refreshing**: Pull-to-refresh or background sync indicator.

---

## 10. Animation and Micro-Interaction Guidelines

### 10.1 Timing

| Animation Type | Duration | Easing |
|----------------|----------|--------|
| Hover state change | 100-150ms | ease-out |
| Button press feedback | 100ms | ease-out |
| Modal open | 200-300ms | ease-out |
| Modal close | 150-200ms | ease-in |
| Page transition | 200-400ms | ease-in-out |
| Toast enter | 250ms | ease-out |
| Toast exit | 200ms | ease-in |
| Skeleton shimmer | 1500-2000ms cycle | linear |
| Expand/collapse | 200-300ms | ease-in-out |

### 10.2 Principles

- **Purpose**: Every animation should serve a purpose (orientation, feedback, continuity).
- **Respect preferences**: Honor `prefers-reduced-motion` media query. Reduce or remove animations.
- **Performance**: Use `transform` and `opacity` for animations. Avoid animating layout properties.
- **Consistency**: Same type of transition everywhere for the same type of action.
- **Subtlety**: Animations should be felt, not watched. If users notice the animation, it's probably too long.

---

## Version
Last updated: 2026-03-20
Schema version: 2.0
