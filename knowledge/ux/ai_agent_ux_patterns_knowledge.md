# AI & Agent UX Patterns

## Overview

Reference this file when building any AI-powered interface: chatbots, copilots, autonomous agent UIs, multi-agent dashboards, or any system where an AI model interacts with a user. This file extends `ux_interaction_patterns_knowledge.md` with patterns unique to AI-powered interfaces that do not exist in traditional UI/UX.

Traditional UI patterns assume deterministic outputs from user actions. AI interfaces introduce non-determinism, latency from generation, confidence variability, and the need for transparency about what the system is doing and why. Every pattern in this file addresses one or more of those differences.

---

## 1. Conversational UI Patterns

### Chat Message Layout

#### User Messages
- Right-aligned within the conversation container
- Brand-colored background (use primary brand color at reduced opacity for readability)
- Max-width: 80% of container (prevents single-word messages from stretching)
- Group messages sent within 60 seconds under a single timestamp
- Border radius: larger on the sender side, smaller on the tail side (speech bubble shape)
- Font: same as body text, no special styling

#### Assistant Messages
- Left-aligned within the conversation container
- Neutral background (light gray in light mode, dark gray in dark mode)
- Full-width allowed to accommodate rich content (code blocks, tables, images)
- Support for rich content types:
  - Code blocks with syntax highlighting and copy button
  - Tables with horizontal scroll on overflow
  - Inline images with lightbox on click
  - LaTeX/math rendering
  - Collapsible sections for long outputs
  - Embedded interactive elements (buttons, forms) when agent actions are available
- Avatar or agent icon in the left gutter

#### System Messages
- Centered horizontally
- Muted styling: smaller font, reduced opacity, no background or subtle divider line
- Used for status updates: "Agent started a new task", "Conversation resumed", "Context cleared"
- Do not use for AI responses; system messages are for meta-information only

#### Message Metadata
- Timestamp: relative format ("2m ago", "1h ago"), switching to absolute after 24 hours
- Model attribution: optional, shown as a subtle label ("GPT-4", "Claude") for multi-model setups
- Token count: power-user feature, hidden by default, available in developer/advanced mode
- Edit indicator: "edited" label if user modified their message after sending
- Feedback controls: thumbs up/down on assistant messages (not on every message; offer after meaningful responses)

### Input Patterns

#### Text Input
- Single-line by default with auto-expand to multiline as user types
- Shift+Enter for manual newline; Enter to send (configurable)
- Placeholder text: a specific example prompt, not generic "Type a message..."
- Character/token counter visible when approaching limits

#### Suggested Prompts / Quick Action Chips
- Display above or within the input area
- 3-5 contextual suggestions based on current conversation state
- On empty conversation: starter prompts showcasing key capabilities
- On error: recovery suggestions ("Try rephrasing", "Ask something else")
- Style: pill-shaped buttons, secondary color, dismiss on use

#### File and Image Attachments
- Drag-and-drop zone (highlight input area on drag)
- Click-to-attach button with file type filtering
- Preview thumbnails for images, file icon + name for documents
- Progress bar during upload
- Remove button on each attachment before sending
- Clear size limits communicated ("Max 10MB per file")

#### Context Window Indicator
- Visual meter showing percentage of context used (subtle, not prominent)
- Warning state at 75%: "Context is getting full"
- Critical state at 90%: "Consider starting a new conversation or summarizing"
- Tooltip explains what context window means in plain language

#### Stop Generation Button
- Appears immediately when generation starts
- Prominent placement: replaces or overlays the send button
- Large tap target (minimum 44x44px)
- Label: "Stop" with a square icon, not just an icon
- Partial response is preserved and displayed after stopping

### Message Threading

#### Linear Thread (Default)
- Simple chronological message list
- Best for most conversational AI interfaces
- Clear visual separation between turns

#### Branching Conversations
- Fork icon on any user message to "try a different prompt"
- Branch selector: dropdown or tab-style navigator
- Visual indicator of which branch is active
- Use case: exploring alternative approaches, A/B testing responses

#### Pinned / Bookmarked Messages
- Pin icon on any message
- Pinned messages accessible from a sidebar panel
- Use case: saving important instructions, reference responses, key findings

---

## 2. Streaming & Progressive Response

### Token-by-Token Rendering

- Cursor/caret animation at the insertion point (blinking line or block cursor)
- Smooth auto-scroll to bottom during generation (pause auto-scroll if user scrolls up)
- Resume auto-scroll button: "Jump to latest" floating button when user is scrolled up
- Partial markdown rendering strategy:
  - Render completed paragraphs and blocks immediately
  - Buffer incomplete markdown syntax (e.g., don't render a half-opened code fence)
  - Headings render as soon as the line is complete
  - Lists render item-by-item
  - Code blocks render once the closing fence is detected (show raw text as fallback during streaming)

### Block-Level Progressive Disclosure

- Text content renders first (lowest latency to first meaningful content)
- Code blocks: appear with syntax highlighting applied after block completion
- Images: skeleton placeholder with aspect ratio hint, then load
- Tables: render row-by-row if possible, or show skeleton then full table
- Collapsible sections: default to collapsed for outputs longer than 20 lines

### Performance Considerations

- Debounce DOM updates to 16ms intervals (targeting 60fps)
- Use `requestAnimationFrame` for rendering token batches, not individual tokens
- Virtual scrolling for conversations longer than 100 messages
- Lazy-load messages outside the viewport (keep most recent 50 in DOM)
- Throttle markdown parsing: parse completed blocks, not on every token
- Memory management: dispose of off-screen rich content (code highlighting, rendered math)

---

## 3. Confidence & Uncertainty Communication

### Visual Confidence Indicators

**DO:**
- Use qualitative labels: "High confidence", "Uncertain", "Best guess"
- Color-code subtly using opacity and font-weight variations (not hue changes)
- Show confidence only when uncertainty is meaningful to the user's decision
- Group uncertain claims together in a "Verify these" section

**DON'T:**
- Show numeric percentages (users miscalibrate on AI confidence numbers)
- Use traffic-light colors (red/yellow/green) for confidence — this implies objective measurement
- Put confidence indicators on every response (creates noise and anxiety)
- Use confidence as a disclaimer shield ("I'm only 60% sure" does not help)

### Citation & Source Linking

- Inline citations: superscript numbers [1] with hover preview showing source title and snippet
- Source panel: collapsible footer or sidebar listing all sources for the response
- "Based on..." attribution: when the response draws on specific retrieved documents or context
- Link style: visually distinct from regular links, use a citation-specific style (e.g., bracketed numbers)
- Source quality indicator: domain icon, publication date, source type (documentation, forum, paper)

### Hedging Language Guidelines

**Appropriate hedging:**
- "This appears to be..."
- "Based on the available information..."
- "Typically, this would..."
- "I'd recommend verifying this with..."

**Avoid:**
- "I'm 73% sure..." (false precision)
- "There's a high probability..." (sounds statistical without being)
- "I think..." (anthropomorphizes unnecessarily)
- "In my opinion..." (AI does not have opinions)

**When to hedge:** Factual claims about the real world, medical/legal/financial advice, predictions about future events, claims about specific people or organizations.

**When NOT to hedge:** Code generation (either it works or it doesn't), formatting tasks, clear procedural instructions, mathematical calculations, definitions of well-established concepts.

---

## 4. Error & Recovery States

### AI-Specific Error Types

#### Hallucination Disclosure
- Message: "I may have included inaccurate information. Please verify [specific claim]."
- Visual: warning banner above suspect content, with a subtle highlight on the specific passage
- Do not disrupt reading flow with inline warnings — use a top-of-response banner
- Link to sources where the user can verify the claim

#### Rate Limiting
- Message: "You've reached the usage limit. You can send another message in [time]."
- Visual: non-blocking banner at top of input area, countdown timer
- Show queue position if applicable: "You're #3 in queue"
- Suggest alternatives: "Try again in 2 minutes, or switch to [faster model]"

#### Context Overflow
- Message: "This conversation is getting long. I may lose earlier context."
- Visual: context meter transitions to warning state
- Offer actions: "Summarize conversation", "Start new chat with summary", "Continue anyway"
- Proactive: warn before overflow, not after

#### Content Policy
- Message: "I can't help with that specific request. Here's what I can do instead: [alternative]."
- Visual: soft redirect with a suggestion, not a harsh red error
- Never quote back the problematic content
- Always offer a constructive path forward

#### Model Unavailable
- Message: "The AI is temporarily unavailable. Your message has been saved."
- Visual: status banner with retry option
- Queue the message for automatic retry
- Show system status link if available

### Retry Patterns

- **Auto-retry**: Hidden from user for delays under 3 seconds; use exponential backoff
- **Manual retry**: Button appears after visible failure; placed inline below the failed message
- **Rephrase suggestion**: When the error seems prompt-related, suggest "Try rephrasing your question"
- **Edit-and-resubmit**: Allow editing the original prompt, not just retrying the same one
- **Retry with different model**: Offer if the failure is model-specific

### Graceful Degradation

- **Model fallback**: Transparent disclosure — "Using a faster model for this response"
- **Offline mode**: Show cached responses, queue new requests for when connectivity returns
- **Partial response recovery**: Save and display whatever was generated before the failure occurred
- **Feature reduction**: Disable advanced features (image generation, web search) when their backends are down, rather than failing entirely

---

## 5. Human-in-the-Loop Patterns

### Decision Checkpoints

#### Pre-Action Confirmation
- Prompt: "I'm about to [specific action]. Proceed?"
- Buttons: Clear Cancel and Confirm actions
- Default focus on Cancel for destructive actions, Confirm for safe actions
- Include a summary of what will happen, not just the action name

#### Destructive Action Gates
- Red-styled confirmation for irreversible actions
- Require explicit text input for high-stakes actions ("Type DELETE to confirm")
- Show what will be affected: "This will modify 3 files: [list]"
- Cool-down period: disable confirm button for 2 seconds on critical actions

#### Batch Confirmation
- Prompt: "I'll make these N changes: [summarized list]. Approve all / Review each?"
- "Approve all" for confident users
- "Review each" for cautious users, stepping through one at a time
- "Approve selected" with checkboxes for mixed confidence

### Review-Before-Send

- Draft preview with diff highlighting (additions in green, removals in red)
- Edit capability before final submission
- Binary choice: "Looks good" / "Make changes" — simple and clear
- Preview should show the actual output format, not a simplified version

### Edit & Regenerate

- **Edit user message**: Modifies the message in-place and regenerates the response (does not append a correction)
- **Regenerate button**: On every assistant message, with optional guidance field ("Try again, but more concise")
- **Response versioning**: Navigate between attempts with v1/v2/v3 indicators or left/right arrows
- **Preserve context**: Regeneration should keep subsequent conversation context options clear

### Escalation Patterns

- "Connect me to a human" — always available, never hidden behind menus
- Graceful handoff: pass conversation context summary to human agent automatically
- Honest limitation disclosure: "This is beyond my capability because [specific reason]"
- Offer to prepare a summary for the human agent before handoff
- Return path: ability to resume AI assistance after human interaction

---

## 6. Agent Status Communication

### Thinking / Processing States

| State | Visual | Label Example |
|-------|--------|---------------|
| Thinking | Pulsing dot animation | "Thinking about your question..." |
| Searching | Magnifying glass icon + animation | "Searching documentation..." |
| Executing | Gear/terminal icon + spinner | "Running code analysis..." |
| Reviewing | Checkmark icon + animation | "Checking my work..." |
| Waiting | Clock icon | "Waiting for API response..." |

**Rule:** Always show WHAT the agent is doing, not just that it is busy. "Processing..." is unacceptable; "Analyzing your data..." is good.

### Multi-Step Task Progress

- Step indicator: "Step 2 of 5: Analyzing data" with a progress bar or step dots
- Collapsible step log: power users can expand to see each step's input/output detail
- Estimated time remaining: show only if the estimate is reliable (based on historical data); otherwise omit entirely — a wrong estimate is worse than no estimate
- Cancel/pause capability: always available for tasks longer than 5 seconds
- Step completion indicators: checkmark for done, spinner for active, dot for pending
- Error recovery per step: if step 3 fails, offer to retry from step 3, not from the beginning

### Tool Use Transparency

- Show which tools are being invoked: "Using web search...", "Reading file...", "Querying database..."
- Tool results should be collapsible/expandable (collapsed by default for most users)
- Explain WHY a tool was used when it is not obvious: "I searched the web because this requires current information"
- Tool error handling: if a tool fails, show the failure and the agent's recovery strategy
- Security-sensitive tools (file write, API calls, database mutations) always require confirmation

### Background Task Management

- Task queue visible in a sidebar or status bar
- Status indicators per task: pending (gray), running (blue/animated), complete (green), failed (red)
- Notification on completion: toast notification or badge count, never a modal dialog
- Resume/retry controls on failed tasks
- Cancel button on pending and running tasks
- Task history: completed tasks remain visible with their results

---

## 7. Progressive AI Disclosure (Onboarding)

### First-Time Experience

- Welcome message with 3-4 specific capability examples (not generic "How can I help?")
- Suggested starter prompts: clickable, covering different capability areas
- Quick capability tour: optional, skippable, maximum 3 steps
- Set expectations explicitly: "I'm best at X, Y, Z. I can't do A, B, C."
- Tone: warm and competent, not servile or overly enthusiastic

### Capability Discovery

- Contextual hints: "Did you know you can attach files?" — shown only when relevant, maximum once per session
- Feature discovery through natural use: when user describes an image, suggest the attachment feature
- Help/capabilities command: always available via "/help" or a help button
- Progressive feature unlock: reveal advanced features as users demonstrate comfort with basics
- Avoid tooltip overload: no more than one contextual hint per conversation

### Power User Features

- **Keyboard shortcuts**: Ctrl+Enter to send, Escape to cancel, Up arrow to edit last message, / for slash commands
- **System prompt / custom instructions**: accessible from settings, persistent across conversations
- **Model selection**: dropdown when multiple models are available, with brief capability descriptions
- **Parameter controls**: temperature, max tokens, top-p — in an advanced settings panel, never on the main interface
- **Conversation export**: JSON, Markdown, or plain text formats
- **Sharing**: generate a shareable link with optional expiration
- **API access**: for developer users, show the equivalent API call

---

## 8. Multi-Agent Patterns

### Agent Identification

- **Visual differentiation**: unique avatar, name, and color accent per agent
- **Role label**: displayed below name — "Research Agent", "Code Agent", "Design Agent"
- **Capability summary**: shown on hover or tap, listing what this agent can do
- **Status indicator**: online/busy/offline dot on the avatar
- Color coding: consistent throughout the interface (agent's messages, status indicators, and actions all use the same accent color)

### Agent Handoff

- Visible handoff message: "Passing this to [Agent Name] who specializes in [domain]"
- Context preservation indicator: "I've shared our conversation context with [Agent Name]"
- Return path: explicit option to go back to the previous agent
- Handoff reason: brief explanation of why the handoff is happening
- No dead ends: if the receiving agent cannot help, it should hand back with explanation

### Parallel Agent Work

- Split-view or tabbed interface when multiple agents work simultaneously
- Aggregation view: combined results from multiple agents in a unified response
- Conflict resolution: when agents disagree, present both perspectives with explanations
- Progress tracking: show each agent's progress independently
- User can prioritize: "Focus on Agent A's results" or "Wait for all agents"

### Orchestration Visibility

- Agent workflow diagram: for complex multi-agent tasks, show the plan visually
- Active agent indicator: highlight which agent is currently working
- Overall task progress: percentage or step count across all agents
- Audit trail: complete log of which agent did what and when
- User override: ability to skip an agent's step or redirect the workflow

---

## 9. Accessibility for AI Interfaces

### Screen Reader Considerations

- New assistant messages: use `aria-live="polite"` — screen reader announces when convenient
- Error messages: use `aria-live="assertive"` — immediate announcement
- Streaming content: announce completion of the response, not each token
- Tool use status: announce start and completion, not intermediate steps
- Message roles: use semantic markup or `aria-label` to distinguish "You said" from "Assistant said"
- Rich content: provide text alternatives for code blocks, images, and diagrams

### Keyboard Navigation

- Tab through messages (each message is a focusable landmark)
- Enter to expand interactive elements within a message
- Escape to cancel generation or close expanded content
- Arrow keys to navigate within message lists
- Slash commands as accessible alternative to button-based actions
- Focus management: new message receives focus announcement, input retains focus for typing

### Cognitive Load Management

- Limit information density: break long AI responses into digestible sections
- Progressive disclosure: summary first, then "Show more" for details
- Clear visual hierarchy: headings, spacing, and typography to structure long responses
- Reduce decision fatigue: present 2-3 clear options, not open-ended choices
- Consistent layout: messages always appear in the same location and format
- Reading time estimate: for long responses, show approximate reading time

### Motion and Animation

- Respect `prefers-reduced-motion`: disable streaming animation, use instant rendering
- Provide static alternatives to animated status indicators
- No auto-playing animations that cannot be paused

---

## 10. Anti-Patterns to Avoid

### Transparency Violations
- **Uncanny valley**: Do not pretend to be human. Be transparently AI. Use "I" cautiously and never claim human experiences.
- **Hidden automation**: Never take actions without user awareness. Even "helpful" background actions need disclosure.
- **Prompt injection display**: Never render untrusted content as UI elements. Sanitize all AI output before rendering as interactive components.

### Communication Failures
- **Confidence theater**: Do not present uncertain answers with false authority. Hedging is better than false confidence.
- **Response bloat**: Do not pad responses with unnecessary caveats, qualifiers, and "As an AI language model..." preambles.
- **Over-apologizing**: One acknowledgment of a mistake is sufficient. Repeating "I apologize" in every subsequent message is noise.
- **Context amnesia**: Do not ask for information already provided in the conversation. If context is lost, explain why.

### Interaction Failures
- **Blank input intimidation**: Never show an empty input with no guidance. Always provide at least placeholder text or suggested prompts.
- **Modal interruptions**: Never use modal dialogs for AI status updates. Use inline or toast notifications.
- **Infinite loading**: Never show a spinner with no context. Always indicate what is happening and provide a cancel option.
- **Forced linearity**: Do not prevent users from editing earlier messages or branching conversations.
- **Irrecoverable errors**: Every error state must have a recovery path. No dead ends.

### Design Failures
- **Anthropomorphic excess**: Typing indicators that mimic human typing speed, unnecessary "thinking" delays, or emotional responses that imply sentience.
- **Feature dumping**: Exposing all capabilities at once. Progressive disclosure is essential for AI interfaces.
- **Ignoring platform conventions**: AI interfaces still need to follow platform-standard navigation, scrolling, and interaction patterns.

---

## Implementation Checklist

When building an AI-powered interface, verify these critical items:

- [ ] Streaming responses render smoothly at 60fps
- [ ] Stop generation button is always visible during generation
- [ ] Error states have clear recovery paths
- [ ] Context window usage is communicated before overflow
- [ ] Destructive agent actions require explicit confirmation
- [ ] Screen readers can navigate the conversation meaningfully
- [ ] `prefers-reduced-motion` is respected for all animations
- [ ] Tool use is visible and explainable to the user
- [ ] Users can edit messages and regenerate responses
- [ ] Multi-agent handoffs preserve context and provide return paths
- [ ] Confidence indicators use qualitative labels, not numeric percentages
- [ ] First-time users see capability examples and suggested prompts
- [ ] Background tasks notify on completion without modal interruption
- [ ] All AI-generated content is sanitized before rendering as interactive UI

---

## Cross-References

- `ux_interaction_patterns_knowledge.md` — Base interaction patterns this file extends
- `ux_writing_knowledge.md` — Tone and copy guidelines for AI-generated text
- `ux_quality_assurance_knowledge.md` — Testing and validation for AI UX
- `knowledge/system/validation_rules.md` — Automated quality checks
