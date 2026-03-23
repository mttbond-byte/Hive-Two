# Vibe Design Research Knowledge

## Purpose
Defines the research methodology for design projects within the Bondy Design & UX System. Research is the foundation of all design decisions — this file provides structured frameworks for gathering, analyzing, and synthesizing visual design intelligence.

---

## 1. Competitive Analysis Framework

### 1.1 Visual Audit Process
Conduct a systematic visual audit of 5-10 competitors or comparable products.

**Audit Dimensions:**
| Dimension | What to Capture | How to Document |
|-----------|----------------|-----------------|
| Color palette | Primary, secondary, accent, neutral colors | Hex codes, usage ratios |
| Typography | Font families, sizes, weights, hierarchy | Font stack, scale ratio |
| Layout patterns | Grid system, whitespace, density | Screenshots, wireframes |
| Imagery style | Photography, illustration, iconography | Moodboard, style notes |
| Component design | Buttons, cards, forms, navigation | Component screenshots |
| Motion/animation | Transitions, micro-interactions, loading | Video captures, descriptions |
| Brand voice (visual) | Formal/casual, playful/serious spectrum | Rating scale 1-10 |

**Audit Template:**
```yaml
competitor_audit:
  name: "[Competitor Name]"
  url: "[URL]"
  date_audited: "[Date]"
  overall_impression: "[1-2 sentences]"
  colors:
    primary: "#hex"
    secondary: "#hex"
    accent: "#hex"
    neutrals: ["#hex", "#hex", "#hex"]
    background: "#hex"
  typography:
    heading_font: "[Font Name]"
    body_font: "[Font Name]"
    mono_font: "[Font Name]"
    scale_ratio: "[e.g., 1.25 major third]"
  layout:
    grid_type: "[e.g., 12-col, flexible, asymmetric]"
    max_width: "[e.g., 1280px]"
    density: "[sparse/moderate/dense]"
    whitespace_approach: "[generous/balanced/tight]"
  imagery:
    style: "[photography/illustration/abstract/mixed]"
    tone: "[warm/cool/neutral]"
    subjects: "[people/product/abstract/nature]"
  strengths: ["[point 1]", "[point 2]"]
  weaknesses: ["[point 1]", "[point 2]"]
  differentiators: ["[point 1]", "[point 2]"]
```

### 1.2 Pattern Mining
Identify recurring design patterns across the competitive set:
- **Common patterns** — Elements that appear in 70%+ of competitors (table stakes)
- **Emerging patterns** — Elements in 30-70% (potential differentiators)
- **Rare patterns** — Elements in <30% (high differentiation opportunity)
- **Anti-patterns** — Universally avoided elements (likely problematic)

### 1.3 Gap Identification
Map the competitive landscape on two axes relevant to the project:
- Axis examples: formal-casual, minimal-maximal, traditional-innovative, playful-serious
- Plot each competitor on the map
- Identify open quadrants = opportunity spaces
- Validate gaps against target audience preferences

**Gap Analysis Template:**
```
Axis X: [____________] <-----> [____________]
Axis Y: [____________] <-----> [____________]

Quadrant Map:
  [High Y]
     |
  Q2 |  Q1
     |
-----+------ [High X]
     |
  Q3 |  Q4
     |
  [Low Y]

Competitors plotted: [list with coordinates]
Open space identified: [quadrant and rationale]
Recommended position: [coordinates and justification]
```

---

## 2. Mood Board Creation Methodology

### 2.1 Image Sourcing Strategy
**Primary sources (in order of preference):**
1. Direct photography or custom illustration
2. Curated stock (Unsplash, Pexels, Adobe Stock)
3. Design reference sites (Dribbble, Behance, Awwwards)
4. Cultural reference material (art, architecture, nature, fashion)
5. Historical design references (when style-specific)

**Per mood board, collect:**
- 15-25 images minimum, curate down to 8-12 final
- At least 3 color reference images
- At least 2 typography reference images
- At least 3 layout/composition reference images
- At least 2 texture/material reference images
- 1-2 "wildcard" inspirational images

### 2.2 Curation Process
1. **Collect broadly** — Gather 30+ images without filtering
2. **First pass** — Remove anything that creates cognitive dissonance with the project
3. **Cluster** — Group remaining images by theme or feeling
4. **Identify threads** — Find the 2-3 dominant visual threads
5. **Refine** — Select the strongest representative of each thread
6. **Compose** — Arrange the final board with intentional hierarchy
7. **Annotate** — Add brief notes explaining why each image is included

### 2.3 Theme Extraction
From the final mood board, extract:
```yaml
mood_board_themes:
  primary_theme: "[e.g., serene technology]"
  supporting_themes: ["[theme 2]", "[theme 3]"]
  color_direction: "[warm neutrals with electric blue accent]"
  texture_direction: "[smooth, matte, subtle grain]"
  energy_level: "[low/medium/high]"
  formality_level: "[casual/balanced/formal]"
  key_adjectives: ["[adj1]", "[adj2]", "[adj3]", "[adj4]", "[adj5]"]
  avoid_adjectives: ["[adj1]", "[adj2]", "[adj3]"]
```

---

## 3. Color Research

### 3.1 Cultural Associations
Research color meaning across target cultures:

| Color | Western | East Asian | Middle Eastern | Latin American |
|-------|---------|------------|----------------|----------------|
| Red | Passion, danger, urgency | Luck, prosperity, celebration | Danger, caution | Passion, religion |
| Blue | Trust, calm, corporate | Immortality, healing | Protection, spirituality | Trust, serenity |
| Green | Nature, money, health | Youth, eternity, fertility | Islam, paradise, wealth | Death (some), nature |
| Yellow | Optimism, caution | Royalty, courage | Happiness, prosperity | Death, mourning (some) |
| White | Purity, cleanliness | Death, mourning | Purity, peace | Peace, purity |
| Black | Elegance, death, power | Power, knowledge | Evil, mystery | Mourning, masculinity |
| Purple | Royalty, luxury | Wealth, privilege | Wealth, spirituality | Mourning (Brazil) |
| Orange | Energy, warmth | Courage, happiness | Joy, spirituality | Sun, earth |
| Pink | Femininity, romance | Trust, spring | Varied | Varied |

### 3.2 Industry Color Norms
```yaml
industry_colors:
  finance: [navy, dark blue, green, gold, white]
  healthcare: [blue, teal, white, soft green]
  technology: [blue, purple, gradient, dark mode]
  food: [red, orange, yellow, green, warm tones]
  luxury: [black, gold, deep jewel tones, white]
  education: [blue, green, warm colors, bright accents]
  crypto: [purple, neon green, electric blue, dark backgrounds]
  wellness: [sage, soft pastels, earth tones, white]
  entertainment: [bold primaries, neons, high contrast]
  sustainability: [earth tones, green, natural browns, cream]
```

### 3.3 Trend Analysis for Color
- Check Pantone Color of the Year and related trend reports
- Monitor design platform trending palettes (Coolors, Adobe Color trends)
- Track tech industry shifts (dark mode prevalence, glassmorphism trends)
- Analyze social media visual trends for the target demographic
- Review fashion runway color trends (they lead digital by 6-12 months)

### 3.4 Color Accessibility Research
Always verify:
- WCAG AA contrast ratios (4.5:1 for normal text, 3:1 for large text)
- WCAG AAA contrast ratios when required (7:1 for normal text)
- Color-blind safe palettes (test with deuteranopia, protanopia, tritanopia simulators)
- Dark mode and light mode viability for chosen palette

---

## 4. Typography Research

### 4.1 Font Pairing Methodology
**The Pairing Principles:**
1. **Contrast** — Pair fonts that differ on at least one axis (serif+sans, geometric+humanist)
2. **Harmony** — Ensure shared underlying structure (similar x-height, proportions)
3. **Hierarchy** — Display font for headings, readable font for body
4. **Context** — Match formality level to content type

**Systematic Pairing Process:**
```
Step 1: Define the role for each font
  - Display/heading font: [expressive, branded, attention-grabbing]
  - Body font: [readable, neutral, comfortable at small sizes]
  - Mono font (if needed): [code, data, technical content]

Step 2: Select axis of contrast
  - Serif vs. sans-serif
  - Geometric vs. humanist
  - High-contrast vs. low-contrast
  - Condensed vs. wide

Step 3: Test pairings at real content scale
  - Heading at 32-48px
  - Subheading at 20-24px
  - Body at 16px
  - Small text at 14px
  - Check at 1x and 2x resolution

Step 4: Verify performance
  - File size per font weight
  - Number of weights needed (aim for 3-4 max)
  - Variable font availability
  - Fallback font matching (system fonts)
```

### 4.2 Readability Research
- **Optimal line length**: 45-75 characters per line (66 ideal)
- **Line height**: 1.4-1.6 for body text, 1.1-1.3 for headings
- **Paragraph spacing**: 0.5-1.0em between paragraphs
- **Font size minimums**: 16px body (desktop), 16px body (mobile — never smaller)
- **Weight considerations**: Regular (400) for body, Semi-bold (600) or Bold (700) for headings

### 4.3 Brand Fit Assessment
Rate each font candidate on:
```yaml
font_assessment:
  font_name: "[Name]"
  personality_match: "[1-10]"  # How well does it match brand personality?
  readability: "[1-10]"        # How readable at target sizes?
  versatility: "[1-10]"        # How many weights/styles available?
  uniqueness: "[1-10]"         # How distinctive vs. commonly used?
  performance: "[1-10]"        # File size, loading speed?
  language_support: "[1-10]"   # Character set coverage?
  licensing: "[free/paid/variable]"
  variable_font: "[yes/no]"
  total_score: "[calculated]"
```

---

## 5. Audience Visual Preference Mapping

### 5.1 Demographic Visual Preferences
```yaml
age_preferences:
  gen_z_18_26:
    colors: [bold, neon, gradient, high contrast]
    typography: [variable, expressive, display]
    layout: [dynamic, card-based, infinite scroll]
    imagery: [authentic, diverse, meme-literate]
    motion: [high, playful, snappy]
  millennials_27_42:
    colors: [mature palette, pastels-to-earth, refined gradients]
    typography: [clean sans-serif, occasional serif for authority]
    layout: [structured, responsive, content-first]
    imagery: [aspirational-but-authentic, lifestyle]
    motion: [purposeful, smooth, not excessive]
  gen_x_43_58:
    colors: [professional, trustworthy, classic]
    typography: [highly readable, traditional, clear hierarchy]
    layout: [conventional, predictable, clear navigation]
    imagery: [professional, quality photography]
    motion: [subtle, functional, not distracting]
  boomers_59_plus:
    colors: [high contrast, not too many, clear distinction]
    typography: [large, highly readable, strong contrast]
    layout: [simple, linear, generous spacing]
    imagery: [clear, relevant, not abstract]
    motion: [minimal, functional only]
```

### 5.2 Professional Context Preferences
```yaml
professional_context:
  c_suite: [refined, data-rich, clean, premium feel]
  developers: [dark mode, monospace, information-dense, no fluff]
  designers: [visually sophisticated, well-crafted, attention to detail]
  marketers: [bold, metric-driven, colorful dashboards]
  general_consumer: [friendly, clear, trustworthy, simple]
```

---

## 6. Trend Analysis Framework

### 6.1 Macro to Micro Pipeline
```
Macro Trends (3-5 year horizon)
  Cultural shifts, technology changes, societal values
  Examples: sustainability, AI integration, digital wellness
    |
    v
Design Trends (1-2 year horizon)
  Visual languages emerging across industries
  Examples: neomorphism, glassmorphism, dark mode, 3D elements
    |
    v
Micro Trends (3-12 month horizon)
  Specific design patterns gaining traction
  Examples: bento grids, AI chat interfaces, gradient mesh
    |
    v
Application (project-specific)
  How to apply relevant micro-trends to this specific project
  Filter through brand, audience, and style constraints
```

### 6.2 Trend Evaluation Criteria
Before adopting any trend, evaluate:
```yaml
trend_evaluation:
  trend_name: "[Name]"
  longevity_risk: "[fad/short-term/medium/long-term/permanent]"
  brand_alignment: "[1-10]"
  audience_receptivity: "[1-10]"
  implementation_cost: "[low/medium/high]"
  accessibility_impact: "[positive/neutral/negative]"
  performance_impact: "[positive/neutral/negative]"
  decision: "[adopt/adapt/avoid/monitor]"
```

### 6.3 Trend Monitoring Sources
- Design platforms: Dribbble, Behance, Awwwards
- Industry reports: AIGA, Pentagram blog, It's Nice That
- Tech platforms: Material Design updates, Apple HIG updates
- Social: Design Twitter/X, design subreddits, Figma community
- Conferences: Config, OFFF, Brand New Conference
- Tools: Google Trends for design-related searches

---

## 7. Research Deliverable Templates

### 7.1 Research Summary Document
```yaml
research_summary:
  project: "[Project Name]"
  date: "[Date]"
  researcher: "[Name/Agent ID]"

  executive_summary: "[2-3 sentences summarizing findings]"

  competitive_landscape:
    analyzed: "[number] competitors"
    key_finding: "[1-2 sentences]"
    opportunity: "[identified gap]"

  audience_insights:
    primary_segment: "[description]"
    visual_preferences: "[summary]"
    pain_points: "[visual/UX pain points]"

  color_direction:
    recommended_palette: ["#hex1", "#hex2", "#hex3", "#hex4", "#hex5"]
    rationale: "[why these colors]"

  typography_direction:
    heading_font: "[Font recommendation]"
    body_font: "[Font recommendation]"
    rationale: "[why these fonts]"

  style_recommendation:
    primary_style: "[from STYLE_ROUTER]"
    secondary_influence: "[optional]"
    rationale: "[why this style]"

  mood_board: "[link or embedded]"

  risks_and_considerations:
    - "[risk 1]"
    - "[risk 2]"

  next_steps:
    - "[action 1]"
    - "[action 2]"
```

### 7.2 Quick Research Checklist
For time-constrained projects, at minimum complete:
- [ ] 3 competitor visual audits
- [ ] 1 mood board (8-12 images)
- [ ] Color palette draft with accessibility check
- [ ] Font pairing selection with readability test
- [ ] Style recommendation via STYLE_ROUTER.md
- [ ] 1-paragraph audience visual preference summary

### 7.3 Research-to-Design Handoff
After research is complete, hand off to the design workflow:
1. Research summary feeds into `vibe_design_workflow_knowledge.md` Phase 1
2. Style recommendation feeds into `STYLE_ROUTER.md` for SKILL.md loading
3. Color and typography direction feeds into design token definition
4. Mood board feeds into component and layout design

---

## Integration Points
- **STYLE_ROUTER.md** — Research informs style selection
- **visual_psychology_knowledge.md** — Psychology validates research findings
- **vibe_design_workflow_knowledge.md** — Research is Phase 1 of the workflow
- **design_language_knowledge.md** — Research findings shape the design language
- **crypto_audience_intelligence_knowledge.md** — Specialized research for crypto projects
