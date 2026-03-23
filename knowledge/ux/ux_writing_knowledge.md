# UX Writing Knowledge

## Purpose
This file provides frameworks and patterns for writing interface text — microcopy, labels, messages, onboarding flows, and content strategy. Use when crafting any text that appears in a user interface.

**Cross-reference**: For AI-specific copy patterns (streaming responses, capability disclosure, confidence hedging), see Section 9 of this document.

---

## 1. Voice and Tone Guidelines

### 1.1 Voice vs. Tone

- **Voice** is consistent: It reflects the brand's personality and does not change. Think of it as the brand's character.
- **Tone** adapts: It shifts based on context, user emotion, and situation severity. Think of it as how the brand responds to a specific moment.

### 1.2 Voice Attribute Framework

Define your voice using 3-4 attributes. For each, specify "this, not that":

| Attribute | This | Not That |
|-----------|------|----------|
| Confident | Assured, clear, decisive | Arrogant, dismissive, absolute |
| Friendly | Warm, approachable, human | Overly casual, unprofessional, juvenile |
| Helpful | Proactive, clear guidance | Condescending, hand-holding |
| Concise | Efficient, respectful of time | Terse, robotic, incomplete |

### 1.3 Tone Adaptation by Context

| Context | Tone Adjustment | Example |
|---------|----------------|---------|
| Success | Celebratory but not over the top | "Your project is live!" not "OMG AMAZING!!!" |
| Error | Calm, empathetic, action-oriented | "We couldn't save your changes. Try again." |
| Warning | Direct, clear about consequences | "Deleting your account removes all data permanently." |
| Onboarding | Encouraging, patient | "Let's get you set up. This takes about 2 minutes." |
| Empty state | Motivating, helpful | "No projects yet. Create one to get started." |
| Loading/Wait | Reassuring | "Setting things up for you..." |
| Security | Serious, precise | "We detected a sign-in from a new device." |
| Pricing/Payment | Transparent, no surprises | "You'll be charged $29/month starting March 20." |

### 1.4 Brand Personality Spectrum

Position your product on each axis to determine voice:

```
Formal ◆─────────────────────◆ Casual
Serious ◆─────────────────────◆ Playful
Technical ◆─────────────────────◆ Accessible
Authoritative ◆─────────────────────◆ Friendly
Reserved ◆─────────────────────◆ Enthusiastic
```

**Default recommendation for most SaaS**: Slightly casual, moderately serious, accessible, friendly, mildly enthusiastic.

---

## 2. Microcopy Patterns

### 2.1 Button Labels

**Principles**:
- Use a verb (action) + noun (object): "Create Project", "Send Message", "Download Report".
- Exception: Single-word verbs for universal actions: "Save", "Cancel", "Delete", "Close".
- Match the button label to the user's intent, not the system action.
- Primary buttons: Specific ("Create Account"). Secondary buttons: Generic ("Cancel").
- Avoid vague labels: "Submit", "OK", "Confirm", "Yes" (except in simple dialogs).

**Common Button Labels**:

| Action | Recommended | Avoid |
|--------|-------------|-------|
| Creating something | "Create [thing]", "Add [thing]" | "Submit", "New" |
| Saving changes | "Save Changes", "Save" | "Submit", "Update" |
| Deleting | "Delete [thing]", "Remove" | "OK", "Yes" |
| Navigating forward | "Continue", "Next" | "Go", "Proceed" |
| Signing up | "Create Account", "Get Started" | "Submit", "Register" |
| Signing in | "Sign In" | "Login", "Submit" |
| Purchasing | "Buy Now", "Place Order" | "Submit Order" |
| Uploading | "Upload File", "Choose File" | "Browse", "Submit" |

### 2.2 Form Labels and Helper Text

**Labels**:
- Concise noun phrases: "Email address", "Full name", "Password".
- No colons after labels.
- Sentence case, not Title Case.
- Required fields: Mark optional fields with "(optional)" rather than marking required fields with asterisks.

**Helper Text**:
- Appears below the label or below the input.
- Provides format hints: "Must be at least 8 characters"
- Provides context: "We'll use this to send you receipts"
- Disappears when error text replaces it, or moves above the input.

**Placeholder Text**:
- Use sparingly. Placeholders disappear on focus and cannot substitute for labels.
- Best for showing format examples: "e.g., john@example.com"
- Never use as the only label for a field.

### 2.3 Tooltip Text

- Maximum 1-2 sentences.
- Answer the question "What is this?" or "Why is this here?"
- Avoid repeating the label. Add new information.
- For complex features, use a tooltip + "Learn more" link.

---

## 3. Error Message Formula

### The Three-Part Formula

Every error message should contain:

1. **What happened**: State the problem clearly.
2. **Why it happened** (if useful and non-technical): Brief explanation.
3. **What to do next**: Specific, actionable recovery step.

### Error Message Templates

**Validation Errors**:
```
[Field name] [problem]. [Fix].
"Email address isn't valid. Check for typos and try again."
"Password is too short. Use at least 8 characters."
"This username is taken. Try another one."
```

**System Errors**:
```
We couldn't [action]. [Recovery].
"We couldn't save your changes. Check your connection and try again."
"We couldn't load your dashboard. Refresh the page or try again in a few minutes."
```

**Permission Errors**:
```
You don't have access to [resource]. [What to do].
"You don't have access to this project. Ask the project owner to invite you."
```

**Not Found**:
```
We couldn't find [thing]. [Alternative].
"We couldn't find that page. It may have been moved or deleted. Go to the homepage."
```

### Error Message Anti-Patterns

| Avoid | Why | Better |
|-------|-----|--------|
| "Error" | Says nothing | "We couldn't save your file" |
| "Invalid input" | Not specific | "Enter a valid email address" |
| "Something went wrong" (alone) | No recovery path | "Something went wrong. Try refreshing the page." |
| "Error code: 500" | Technical jargon | "We're having server trouble. Try again in a few minutes." |
| "Please contact support" (as only option) | Lazy, bad UX | Offer self-service recovery first |
| "Oops!" | Trivializes frustration | State the problem directly |

---

## 4. Onboarding Copy Framework

### 4.1 Welcome Message

```
"Welcome to [Product], [Name]!"
[One sentence about what the user can do.]
[CTA to first action]
```

Keep it under 30 words. Focus on user benefit, not product features.

### 4.2 Setup Flow Copy

For each step in onboarding:

- **Step headline**: Action-oriented. "Set up your workspace", "Invite your team", "Choose your plan".
- **Step description**: 1 sentence explaining why this step matters to the user.
- **Helper text**: Any context needed for decisions.
- **Skip option**: "Skip for now" (not just "Skip" which feels dismissive).

### 4.3 Progressive Disclosure Tooltips

For feature discovery after onboarding:

```
[Feature name]
[One sentence about the benefit]
[CTA: "Try it" or "Got it"]
```

**Rules**:
- Maximum 3 tooltip tours per session.
- Allow dismissing the entire tour ("Skip tour").
- Don't show again after dismissal.
- Trigger contextually (when the user is near the feature) not randomly.

### 4.4 Empty State Onboarding

See `ux_interaction_patterns_knowledge.md` Section 5.1 for empty state patterns. The copy should:
- Explain the value of the feature (not how it works).
- Provide a clear first action.
- Use an encouraging tone.

---

## 5. Notification Copy

### 5.1 In-App Notifications

**Structure**: [Actor] [action] [object] [timestamp]
```
"Sarah commented on your design" — 2 min ago
"Your export is ready to download" — just now
"3 tasks are due tomorrow" — 1 hour ago
```

**Rules**:
- Lead with the most important information.
- Use relative timestamps ("2 min ago", not "3:47 PM").
- Group related notifications ("Sarah and 2 others commented on your design").
- Include enough context to act without opening the notification.

### 5.2 Push Notifications

**Rules**:
- Title: Max 40 characters. Most important info.
- Body: Max 90 characters. Supporting context.
- Only send for events the user cares about and opted into.
- Include a clear reason to open the app.

**Examples**:
```
Title: "Your order shipped"
Body: "Arriving by Friday, March 22. Track your package."

Title: "Weekly report ready"
Body: "Your team completed 23 tasks this week. View summary."
```

### 5.3 Email Notifications

**Subject line**: Action-oriented, specific, under 50 characters.
**Preview text**: Extends the subject with additional context.
**Body**: Minimal. State what happened, why it matters, single CTA.

```
Subject: "Your invoice for March is ready"
Preview: "Amount due: $29.00 — due April 1"
Body: Brief summary + [View Invoice] button
```

---

## 6. CTA Writing Principles

### 6.1 Primary CTA Formula

**Format**: [Verb] + [Benefit/Object]

| Weak | Strong | Why |
|------|--------|-----|
| "Submit" | "Get your free report" | Benefit-driven |
| "Click here" | "Start your trial" | Specific action |
| "Learn more" | "See how it works" | More descriptive |
| "Sign up" | "Create free account" | Emphasizes value |
| "Buy" | "Add to cart" | Lower commitment |

### 6.2 CTA Hierarchy

- **Primary CTA**: One per page/section. Visually prominent. Specific verb + object.
- **Secondary CTA**: Alternative action. Less visually prominent. Often a text link.
- **Tertiary CTA**: Minor actions. Plain text link.

### 6.3 CTA Placement

- Above the fold for landing pages.
- After the value proposition, not before.
- Repeated at the end of long pages.
- Fixed/sticky for mobile if it's the page's primary action.

---

## 7. Accessibility in Writing

### 7.1 Plain Language Rules

- **Reading level**: Target 6th-8th grade reading level for general audiences. Use Hemingway App or similar tools.
- **Sentence length**: Average 15-20 words. Maximum 25 words.
- **Paragraph length**: 2-3 sentences maximum in UI context.
- **Active voice**: "We sent your receipt" not "Your receipt was sent".
- **Simple words**: "Use" not "Utilize". "Start" not "Commence". "Help" not "Facilitate".
- **Avoid double negatives**: "You can continue" not "You can't not continue".

### 7.2 Inclusive Language

- **Gender**: Use "they/them" for unknown gender. Avoid "he or she".
- **Ability**: "Accessible" not "handicapped-friendly". "People with disabilities" not "disabled people" (person-first).
- **Technical level**: Don't assume technical knowledge. Provide context or links for jargon.
- **Cultural**: Avoid idioms that don't translate. "Stop" not "Hold your horses".
- **Age**: Don't assume digital literacy based on age.

### 7.3 Screen Reader Considerations

- **Link text**: Descriptive. "View billing settings" not "Click here".
- **Alt text**: Describe the function, not the appearance. For decorative images, use empty alt.
- **Button text**: Describes the action. If icon-only, provide aria-label.
- **Heading hierarchy**: Follows logical structure. Don't skip levels.
- **Form error announcements**: Errors should be announced when they appear.

---

## 8. Empty State Messaging

### 8.1 Message Templates by Context

**First use**:
```
"[Feature value statement]"
"[Brief explanation of what goes here]"
[Primary CTA to create/add first item]
```

**No search results**:
```
"No results for '[query]'"
"Try different keywords or check your spelling."
[Clear search] [Browse all]
```

**Filtered to empty**:
```
"No [items] match your filters"
"Try adjusting your filters to see more results."
[Clear filters]
```

**All done / Inbox zero**:
```
"You're all caught up!"
"No new [items] right now. Check back later."
```

**Error state**:
```
"Couldn't load [content]"
"This might be a temporary issue. [Action to recover]."
[Retry] [Go to homepage]
```

---

## 9. AI-Specific Copy Patterns

### 9.1 Capability Disclosure

When introducing AI features, be transparent about what the AI can and cannot do:

```
Good: "AI-generated summary — may contain inaccuracies. Review before sharing."
Good: "Suggested by AI based on your past projects."
Bad: "AI-powered!" (no context on limitations)
Bad: "Smart suggestions" (obscures the AI involvement)
```

**Rules**:
- Always label AI-generated content explicitly.
- Include a confidence qualifier when appropriate.
- Provide a way to report or correct AI errors.
- Never present AI output as absolute fact.

### 9.2 Confidence Hedging Language

| Confidence Level | Language Pattern | Example |
|-----------------|-----------------|---------|
| High (>90%) | Direct statement with source | "Based on your data, revenue increased 23%." |
| Medium (60-90%) | Qualified statement | "This appears to be a billing issue." |
| Low (30-60%) | Hedged suggestion | "This might be related to your recent settings change." |
| Very low (<30%) | Disclaimer + suggestion | "I'm not sure about this. You may want to check with your team." |

### 9.3 Streaming Response Copy

For interfaces where AI responses appear progressively:

- **Starting**: Show a typing indicator or "Thinking..." with subtle animation.
- **During**: Render text as it arrives. No "please wait" messages mid-stream.
- **Complete**: Subtle indicator that the response is complete (stop animation, show action buttons).
- **Error mid-stream**: "Response interrupted. [Retry] or [Start over]."

### 9.4 Prompt Input Copy

**Placeholder text**: Suggest what the user can ask. Rotate examples.
```
"Ask anything about your data..."
"Describe what you'd like to create..."
"e.g., 'Summarize last week's sales report'"
```

**Helper text below input**:
```
"AI responses may be inaccurate. Always verify important information."
```

### 9.5 AI Error States

| Situation | Copy Pattern |
|-----------|-------------|
| AI service unavailable | "AI features are temporarily unavailable. You can still [manual alternative]." |
| Rate limited | "You've reached the AI usage limit. Resets in [time]. [Upgrade plan]" |
| Content filtered | "This request couldn't be processed. Try rephrasing your question." |
| Timeout | "This is taking longer than expected. [Wait] or [Try a simpler request]" |
| Hallucination warning | "This information couldn't be verified. [View sources] or [Report issue]" |

### 9.6 Human-AI Handoff Copy

When transitioning between AI and human support:

```
"I'll connect you with a team member who can help with this."
"A specialist will follow up within [timeframe]. Here's a summary of your request: [summary]."
"Want to talk to a person instead? [Contact support]"
```

---

## 10. Content Strategy Checklist

Before shipping any interface text, verify:

- [ ] Every label and message serves the user (not the system).
- [ ] Error messages include what happened + what to do.
- [ ] CTAs use specific verbs and describe the outcome.
- [ ] No placeholder text remains ("Lorem ipsum", "TBD", "TODO").
- [ ] Text is consistent (same action = same label everywhere).
- [ ] Tone matches the context (celebratory for success, empathetic for errors).
- [ ] Reading level is appropriate for the audience.
- [ ] All text is accessible (link text descriptive, alt text present, headings logical).
- [ ] AI-generated content is labeled and hedged appropriately.
- [ ] Notifications include enough context to act without additional clicks.
- [ ] No jargon or technical terms without explanation.
- [ ] All text has been reviewed for inclusive language.

---

## Version
Last updated: 2026-03-20
Schema version: 2.0
