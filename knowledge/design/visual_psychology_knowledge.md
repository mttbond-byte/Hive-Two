# Visual Psychology Knowledge

## Purpose
Defines the psychological principles underlying visual design decisions in the Bondy Design & UX System. Every design choice triggers cognitive and emotional responses — this file provides the scientific foundation for making intentional visual decisions.

---

## 1. Color Psychology

### 1.1 Per-Color Analysis

#### Red
- **Associations**: Energy, urgency, passion, danger, excitement, appetite
- **Physiological effect**: Increases heart rate, creates urgency
- **UI usage**: Error states, destructive actions, sale/discount badges, notifications
- **Cultural variations**: Luck/prosperity (China), mourning (South Africa), purity (India)
- **Usage guidance**: Use sparingly — maximum 10% of UI surface. Reserve for CTAs needing urgency or error states. Avoid as a dominant background color (causes fatigue).
- **Hex range**: Warm reds (#E63946) feel more energetic; cool reds (#9B2335) feel more luxurious

#### Blue
- **Associations**: Trust, stability, calm, professionalism, intelligence, reliability
- **Physiological effect**: Lowers blood pressure, creates sense of security
- **UI usage**: Primary brand color (most common in tech), links, trust indicators, informational states
- **Cultural variations**: Immortality (Eastern), evil eye protection (Mediterranean), mourning (Iran)
- **Usage guidance**: Safe as a dominant color. Works across industries. Different shades carry different weight — navy (authority), sky blue (friendly), electric blue (innovative).
- **Hex range**: Corporate (#1E3A5F), Friendly (#4A90D9), Tech (#0066FF), Calm (#6B9BD2)

#### Green
- **Associations**: Nature, growth, health, money, success, freshness, sustainability
- **Physiological effect**: Most restful for the eye, creates balance
- **UI usage**: Success states, positive actions, financial gain, eco-friendly indicators, "go" signals
- **Cultural variations**: Sacred (Islam), infidelity (China historically), nature (universal)
- **Usage guidance**: Natural companion to white/neutral backgrounds. Avoid pairing green with red for color-blind users. Excellent for positive feedback.
- **Hex range**: Nature (#2D6A4F), Money (#1B7A3D), Tech (#00C853), Muted (#7CB342)

#### Yellow
- **Associations**: Optimism, warmth, caution, attention, happiness, creativity
- **Physiological effect**: First color the eye processes, triggers anxiety in excess
- **UI usage**: Warnings, highlights, attention-grabbing elements, optimistic CTAs
- **Cultural variations**: Sacred/imperial (China), mourning (Mexico/Ethiopia)
- **Usage guidance**: Never use as a background for text (readability catastrophe). Use for highlights and warnings. Pairs well with dark text. Limit to 5% of UI surface.
- **Hex range**: Warm (#F4A261), Bright (#FFD60A), Muted (#E9C46A), Caution (#FFC107)

#### Purple
- **Associations**: Luxury, creativity, mystery, royalty, spirituality, innovation
- **Physiological effect**: Stimulates creativity and problem-solving
- **UI usage**: Premium tiers, creative tools, innovative features, Web3/crypto
- **Cultural variations**: Mourning (Thailand/Brazil), royalty (Western), wisdom (Japanese)
- **Usage guidance**: Strong differentiator since fewer brands use it. Works well for tech/innovation. Can feel alienating if overused. Pairs beautifully with gold for luxury.
- **Hex range**: Royal (#6B21A8), Tech (#7C3AED), Soft (#A78BFA), Deep (#4C1D95)

#### Orange
- **Associations**: Energy, enthusiasm, warmth, playfulness, affordability, appetite
- **Physiological effect**: Stimulates activity and appetite
- **UI usage**: CTAs (high visibility), sale badges, friendly notifications, food apps
- **Cultural variations**: Sacred (Hinduism), mourning (Egypt), harvest (Western)
- **Usage guidance**: Excellent CTA color (high contrast on both light and dark backgrounds). More approachable than red. Can feel "cheap" if overused in luxury contexts.
- **Hex range**: Vibrant (#F97316), Warm (#FB923C), Deep (#EA580C), Soft (#FDBA74)

#### Black
- **Associations**: Elegance, power, sophistication, mystery, authority, formality
- **Physiological effect**: Creates sense of depth and weight
- **UI usage**: Text, dark mode backgrounds, luxury aesthetics, high contrast elements
- **Cultural variations**: Death/mourning (Western), power/prestige (universal)
- **Usage guidance**: Pure black (#000000) on pure white (#FFFFFF) creates excessive contrast causing eye strain. Use near-black (#1A1A1A or #0F172A) instead. Essential for dark mode designs.

#### White
- **Associations**: Purity, simplicity, cleanliness, space, clarity, modernity
- **Physiological effect**: Creates sense of openness and freedom
- **UI usage**: Backgrounds, whitespace, cards, clean interfaces
- **Cultural variations**: Death/mourning (East Asian), purity (Western)
- **Usage guidance**: The most important "color" in UI — whitespace is a design element. Use generously. Off-white (#FAFAFA, #F8FAFC) is often better than pure white for backgrounds.

### 1.2 Color Combinations and Their Psychology
```yaml
color_combinations:
  trust_authority: [navy, white, light gray]     # Corporate, SaaS
  energy_action: [red, black, white]              # Sports, gaming
  natural_calm: [green, cream, brown]             # Wellness, organic
  innovation: [purple, teal, dark gray]           # Tech, AI
  warmth_comfort: [orange, warm gray, cream]      # Food, hospitality
  luxury_premium: [black, gold, deep purple]      # Luxury, fashion
  playful_youth: [bright blue, yellow, pink]      # Consumer, social
  clinical_clean: [white, light blue, gray]       # Healthcare, fintech
```

---

## 2. Gestalt Principles Applied to UI

### 2.1 Proximity
**Principle**: Elements close together are perceived as a group.
**UI Application**:
- Group related form fields together with consistent spacing
- Use larger gaps between unrelated sections than within sections
- Card designs group related content within a bounded space
- Navigation items clustered by function
**Spacing rule of thumb**: Inter-group spacing should be 2-3x intra-group spacing

### 2.2 Similarity
**Principle**: Elements that look similar are perceived as related.
**UI Application**:
- Consistent button styles for same-level actions
- Same color for all interactive elements
- Consistent icon style (outline OR filled, not mixed)
- Typography consistency within content types
**Implementation**: Design tokens enforce similarity automatically

### 2.3 Closure
**Principle**: The brain completes incomplete shapes/patterns.
**UI Application**:
- Cards don't always need visible borders — background difference suffices
- Carousel indicators suggest more content exists
- Truncated lists with "show more" imply continuation
- Partial image reveals encourage scrolling
**Risk**: Too much reliance on closure can confuse users with cognitive disabilities

### 2.4 Continuity
**Principle**: The eye follows smooth lines and curves.
**UI Application**:
- Alignment creates visual flow (left-aligned text creates a strong reading line)
- Step indicators and progress bars guide the eye forward
- Consistent gutters create visual rivers that guide scanning
- Scrolling content should maintain visual continuity

### 2.5 Figure/Ground
**Principle**: The brain separates foreground from background.
**UI Application**:
- Modal overlays use dimmed backgrounds to establish figure/ground
- Card elevation (shadow) lifts content from background
- Active states vs. inactive states in navigation
- Dropdown menus appear "above" the content plane
**Critical for**: Modals, tooltips, popovers, dropdown menus, sticky headers

### 2.6 Common Fate
**Principle**: Elements moving in the same direction are perceived as grouped.
**UI Application**:
- List items that slide in together feel like a group
- Parallel animations signal related elements
- Synchronized loading skeletons indicate content blocks
- Carousel items moving together are perceived as a set

### 2.7 Symmetry
**Principle**: Symmetrical elements are perceived as part of a coherent whole.
**UI Application**:
- Centered layouts feel balanced and formal
- Pricing cards often use 3-column symmetric layout
- Asymmetric layouts feel dynamic but can feel unbalanced
- Use intentional asymmetry, never accidental

---

## 3. Visual Hierarchy Techniques

### 3.1 Size
- **Larger elements attract attention first**
- Heading size ratio: H1 should be 2-3x body text size
- Size implies importance — the largest element is perceived as most important
- Use a consistent type scale (1.25 or 1.333 ratio)

### 3.2 Color and Contrast
- **High contrast elements attract attention**
- Primary CTA should have the highest contrast ratio on the page
- Use color to create "layers" of importance (primary, secondary, tertiary)
- Grayscale test: If you desaturate your design, hierarchy should still be clear

### 3.3 Whitespace
- **More whitespace around an element increases its perceived importance**
- Luxury brands use generous whitespace (Apple, premium fashion)
- Dense information reduces individual element importance
- Strategic whitespace is a design tool, not wasted space

### 3.4 Position
- **F-pattern**: Users scan left-to-right, top-to-bottom on text-heavy pages
- **Z-pattern**: Users scan in a Z on image/action-heavy pages
- **Top-left gets first attention** in LTR languages
- **Above the fold** matters but less than it used to — users do scroll
- **Right side** is ideal for CTAs in LTR layouts

### 3.5 Typography Weight and Style
- **Bold text draws attention** within body copy
- Italic is for emphasis within context, not for drawing initial attention
- ALL CAPS works for short labels but reduces readability for sentences
- Letter-spacing in uppercase text improves readability (0.05-0.1em)

### 3.6 Depth and Elevation
- **Elevated elements (shadow) appear closer and more important**
- Material Design's elevation system: 0dp, 1dp, 2dp, 4dp, 8dp, 16dp, 24dp
- Shadows should be subtle in most contexts (avoid harsh drop shadows)
- Consistent shadow direction (usually top-left light source)

---

## 4. Cognitive Load Theory Applied to Design

### 4.1 Miller's Law
**The average person can hold 7 (plus or minus 2) items in working memory.**
- **Application**: Limit navigation items to 5-7 primary items
- **Application**: Group information into chunks of 3-5 related items
- **Application**: Phone numbers are chunked (555-867-5309) for this reason
- **Application**: Dashboard widgets should be limited to 5-7 per view

### 4.2 Hick's Law
**Decision time increases logarithmically with the number of choices.**
- **Application**: Reduce options at each decision point
- **Application**: Use progressive disclosure — show basics first, details on demand
- **Application**: Default selections reduce decision burden
- **Application**: Categorize large option sets (mega menu with sections)
- **Formula**: T = b * log2(n + 1) where n = number of choices

### 4.3 Progressive Disclosure
**Show only what's needed at each stage.**
- Level 1: Essential information and primary action
- Level 2: Supporting details (revealed on interest)
- Level 3: Advanced options (revealed on request)
- Level 4: Full documentation (linked, not inline)
- **Implementation**: Accordions, tabs, "show more" links, tooltip details

### 4.4 Cognitive Load Types
- **Intrinsic load**: Complexity inherent in the task (can't be reduced)
- **Extraneous load**: Complexity from bad design (should be eliminated)
- **Germane load**: Complexity that aids learning (should be optimized)
- **Design goal**: Minimize extraneous load, manage intrinsic load, support germane load

---

## 5. Emotional Design (Don Norman's Three Levels)

### 5.1 Visceral Level (Appearance)
- **What**: Immediate, instinctive reaction to visual appearance
- **Triggers**: Color, shape, composition, imagery, first impression
- **Design action**: Make the first 50ms count — beautiful defaults, polished surfaces
- **Measurement**: Time-to-delight, first impression scores, aesthetic ratings
- **Example**: Apple product pages — immediate "wow" from imagery and layout

### 5.2 Behavioral Level (Usability)
- **What**: Pleasure derived from effective and efficient use
- **Triggers**: Responsiveness, predictability, feedback, ease of use
- **Design action**: Smooth interactions, clear feedback, fast load times
- **Measurement**: Task completion time, error rate, SUS scores
- **Example**: Google search — works perfectly every time, feels effortless

### 5.3 Reflective Level (Meaning)
- **What**: Long-term emotional connection, self-image, meaning
- **Triggers**: Brand alignment with identity, storytelling, social proof
- **Design action**: Brand voice, community, values expression
- **Measurement**: NPS, brand loyalty, word-of-mouth, social sharing
- **Example**: Patagonia — design reflects values users identify with

### 5.4 Applying the Three Levels
```yaml
emotional_design_checklist:
  visceral:
    - "Does the first impression match the brand promise?"
    - "Are colors, typography, and imagery emotionally resonant?"
    - "Would a user screenshot this to share?"
  behavioral:
    - "Can users accomplish tasks without frustration?"
    - "Are interactions smooth and predictable?"
    - "Does the interface provide clear feedback?"
  reflective:
    - "Does using this product make users feel good about themselves?"
    - "Would users recommend this to friends?"
    - "Does the brand story align with user identity?"
```

---

## 6. Typography Psychology

### 6.1 Serif vs. Sans-Serif Perception
| Attribute | Serif | Sans-Serif |
|-----------|-------|------------|
| Perceived as | Traditional, authoritative, trustworthy | Modern, clean, approachable |
| Best for | Long-form reading (print), luxury, editorial | UI, screens, tech, casual |
| Conveys | Establishment, wisdom, reliability | Innovation, simplicity, clarity |
| Risk | Can feel outdated if poorly chosen | Can feel generic if poorly chosen |

### 6.2 Font Weight Associations
- **Thin (100-200)**: Elegant, delicate, fashion, luxury
- **Light (300)**: Refined, airy, modern, premium
- **Regular (400)**: Neutral, readable, everyday, trustworthy
- **Medium (500)**: Slightly emphasized, confident, clear
- **Semi-bold (600)**: Strong, reliable, headings
- **Bold (700)**: Authoritative, impactful, attention-grabbing
- **Extra-bold (800-900)**: Powerful, dominant, statement-making

### 6.3 Letter-Spacing Effects
- **Tight tracking (-0.02em)**: Compact, editorial, headlines, urgency
- **Normal tracking (0)**: Default readability, body text
- **Loose tracking (0.05-0.1em)**: Elegant, luxury, uppercase text, breathing room
- **Very loose tracking (0.15em+)**: Avant-garde, spacious, display only

### 6.4 Line Height Psychology
- **Tight (1.0-1.2)**: Compact, dense, display text, headlines
- **Standard (1.4-1.6)**: Readable, comfortable, body text
- **Loose (1.8-2.0)**: Airy, luxurious, editorial, poetry
- **Very loose (2.0+)**: Experimental, spacious, contemplative

---

## 7. Shape Psychology

### 7.1 Circles and Rounded Shapes
- **Associations**: Unity, community, wholeness, protection, softness
- **Emotional response**: Comfort, safety, friendliness
- **UI application**: Avatars, friendly buttons (rounded corners), progress indicators
- **Brand examples**: Inclusive brands, social platforms, consumer apps

### 7.2 Squares and Rectangles
- **Associations**: Stability, order, reliability, professionalism, structure
- **Emotional response**: Trust, groundedness, formality
- **UI application**: Cards, form fields, structured layouts, data tables
- **Brand examples**: Corporate, enterprise, financial institutions

### 7.3 Triangles
- **Associations**: Direction, dynamism, power, hierarchy, conflict
- **Emotional response**: Energy, progression, tension
- **UI application**: Play buttons, dropdown arrows, directional indicators, warning icons
- **Direction matters**: Pointing up (growth), pointing down (dropdown), pointing right (forward)

### 7.4 Organic/Blob Shapes
- **Associations**: Natural, human, approachable, creative, playful
- **Emotional response**: Warmth, creativity, uniqueness
- **UI application**: Background decorations, illustration style, creative brands
- **Risk**: Can feel unprofessional if overused in corporate contexts

### 7.5 Border Radius Scale
```yaml
border_radius_psychology:
  0px: "Sharp, technical, no-nonsense, developer-oriented"
  2px: "Barely rounded, clean, subtle softness"
  4px: "Standard, balanced, professional"
  8px: "Friendly, modern, approachable"
  12px: "Soft, consumer-friendly, warm"
  16px: "Very soft, playful, casual"
  24px: "Pill-like, trendy, bold"
  full: "Circle/pill, social, avatars, badges"
```

---

## 8. Trust Indicators in Digital Design

### 8.1 Visual Trust Signals
- **Consistent design** — Inconsistency triggers suspicion
- **Professional typography** — Poor font choices undermine credibility
- **Quality imagery** — Low-resolution images reduce trust by 75%
- **White space** — Cluttered designs feel spam-like
- **Color consistency** — Random colors signal amateur work

### 8.2 Social Proof Patterns
- Testimonials with real photos (not stock)
- Star ratings and review counts
- Client logos (recognizable brands)
- Usage statistics ("Trusted by 10,000+ companies")
- Awards and certifications badges

### 8.3 Security Trust Patterns
- Lock icons near sensitive inputs
- SSL indicators (badge, text)
- Payment provider logos (Stripe, PayPal)
- Privacy policy links in context
- Two-factor authentication UI

### 8.4 Authority Trust Patterns
- Team/founder photos and bios
- Press/media mention logos
- Case studies with real data
- Transparent pricing
- Clear contact information (physical address, phone number)

### 8.5 Trust Killers
- Pop-ups on first visit
- Dark patterns (hidden costs, confusing opt-outs)
- Inconsistent styling between pages
- Broken images or layouts
- Slow load times (each second of delay reduces trust)
- Autoplaying video or audio
- Aggressive upsell patterns

---

## Integration Points
- **STYLE_ROUTER.md** — Psychology informs style selection
- **vibe_design_research_knowledge.md** — Research validates psychological assumptions
- **design_prompting_frameworks_knowledge.md** — Prompts incorporate psychological principles
- **visual_style_library_knowledge.md** — Each style leverages different psychological levers
