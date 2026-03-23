# Crypto Audience Intelligence Knowledge

## Purpose
Defines the audience segments, visual preferences, trust signals, and cultural context specific to crypto/Web3 users for the Bondy Design & UX System. Crypto audiences have distinct visual expectations, cultural literacy, and trust requirements that differ significantly from traditional web audiences.

---

## 1. User Segments

### 1.1 DeFi Degens
**Profile**: Power users who actively trade, yield farm, and chase high-risk/high-reward opportunities across DeFi protocols. Often anonymous, technically literate, and extremely active.

```yaml
defi_degens:
  age_range: "18-35"
  technical_level: "High"
  risk_tolerance: "Very high"
  usage_pattern: "Multiple times daily, often mobile"
  platforms: "DEXes, yield aggregators, lending protocols, bridges"
  key_metrics_they_care_about: ["APY", "TVL", "gas fees", "slippage", "IL"]
  decision_speed: "Fast — they want data, not explanations"
  trust_signals: ["Smart contract audits", "TVL", "time in market", "community size"]
  cultural_references: ["Pepe", "wojak", "gm/gn", "wagmi", "ape in"]
  design_implications:
    - "Information density is welcome — they want all the data"
    - "Dark mode is expected, not optional"
    - "Performance over aesthetics — fast load times critical"
    - "Advanced features visible by default (no progressive disclosure needed)"
    - "Real-time data updates are expected"
```

### 1.2 NFT Collectors
**Profile**: Visually oriented users who collect, trade, and display digital art and collectibles. Range from casual collectors to serious art investors.

```yaml
nft_collectors:
  age_range: "20-40"
  technical_level: "Medium to high"
  risk_tolerance: "Medium to high"
  usage_pattern: "Daily browsing, periodic purchases"
  platforms: "Marketplaces, galleries, minting sites, social platforms"
  key_metrics_they_care_about: ["Floor price", "volume", "rarity", "artist reputation"]
  decision_speed: "Variable — impulse mints vs. considered collecting"
  trust_signals: ["Artist verification", "collection size", "holder count", "marketplace reputation"]
  cultural_references: ["PFP culture", "right-click save", "floor is lava", "sweep the floor"]
  design_implications:
    - "Visual quality is paramount — images must render beautifully"
    - "Gallery-like presentation of NFTs"
    - "Rarity indicators and trait displays"
    - "Social proof (who else holds this collection)"
    - "Mobile gallery experience must be polished"
    - "Image loading performance critical (lazy load, progressive JPEG)"
```

### 1.3 Institutional Users
**Profile**: Professional investors, fund managers, compliance officers, and corporate treasury managers interacting with crypto through institutional-grade platforms.

```yaml
institutional:
  age_range: "28-55"
  technical_level: "Medium (crypto) to high (finance)"
  risk_tolerance: "Low to medium (managed)"
  usage_pattern: "Desktop-primary, during business hours"
  platforms: "Institutional custody, OTC desks, compliance tools, analytics"
  key_metrics_they_care_about: ["AUM", "risk metrics", "compliance status", "audit trails"]
  decision_speed: "Slow and deliberate — committee-based"
  trust_signals: ["Regulatory compliance", "insurance", "audit reports", "team credentials", "SOC2"]
  cultural_references: "Traditional finance terminology adapted for crypto"
  design_implications:
    - "Clean, professional interface (Vignelli/Crouwel style)"
    - "Light mode default with dark mode option"
    - "Dense data tables with sorting and filtering"
    - "Compliance indicators prominent"
    - "Enterprise-grade feel — no memes, no casual language"
    - "PDF export for reports"
    - "Multi-signature workflow UI"
```

### 1.4 Newcomers / Retail
**Profile**: First-time or early crypto users exploring the space, buying their first tokens, learning the terminology.

```yaml
newcomers:
  age_range: "18-60 (broadest range)"
  technical_level: "Low"
  risk_tolerance: "Low to medium"
  usage_pattern: "Sporadic, mobile-heavy"
  platforms: "Centralized exchanges, wallet apps, educational platforms"
  key_metrics_they_care_about: ["Price", "simple P&L", "portfolio value"]
  decision_speed: "Slow — need education and reassurance"
  trust_signals: ["Brand recognition", "regulatory status", "customer support", "insurance/protection"]
  cultural_references: "Mainstream understanding only — avoid crypto jargon"
  design_implications:
    - "Cooper style — warm, friendly, accessible"
    - "Progressive disclosure — hide complexity initially"
    - "Educational tooltips and onboarding flows"
    - "Clear, simple language (avoid 'slippage', 'impermanent loss')"
    - "Prominent help/support access"
    - "Step-by-step guided flows for first actions"
    - "Reassuring confirmation screens"
    - "Portfolio displayed in fiat terms (USD/EUR)"
```

### 1.5 Developers
**Profile**: Builders creating smart contracts, dApps, protocols, and tools. They interact with documentation, APIs, SDKs, and developer dashboards.

```yaml
developers:
  age_range: "22-40"
  technical_level: "Very high"
  risk_tolerance: "Variable (personal vs. protocol risk)"
  usage_pattern: "Desktop-primary, long sessions"
  platforms: "Documentation sites, block explorers, testnets, GitHub, dev dashboards"
  key_metrics_they_care_about: ["Gas optimization", "API reliability", "documentation quality", "code examples"]
  decision_speed: "Quick evaluation, deep investigation"
  trust_signals: ["Open source code", "audit reports", "documentation quality", "community activity", "GitHub stars"]
  cultural_references: "Developer memes, technical humor, CLI aesthetic"
  design_implications:
    - "Crouwel style — technical, grid-based, information-dense"
    - "Dark mode is strongly preferred"
    - "Monospace typography for code blocks"
    - "Syntax highlighting"
    - "Copy-to-clipboard on all code examples"
    - "API reference with live sandbox"
    - "Left sidebar navigation for documentation"
    - "Search is critical — must be fast and accurate"
    - "Version switcher for documentation"
```

---

## 2. Visual Preferences by Segment

### 2.1 Comprehensive Preference Matrix

| Element | DeFi Degens | NFT Collectors | Institutional | Newcomers | Developers |
|---------|-------------|----------------|---------------|-----------|------------|
| **Theme** | Dark | Dark or artistic | Light (primary) | Light | Dark |
| **Colors** | Neon on dark | Rich, varied | Navy/gray/white | Blue/green/warm | Gray + accent |
| **Typography** | Mono + sans | Display + body | Professional serif/sans | Friendly sans | Monospace + sans |
| **Density** | Very high | Medium (visual) | High (data) | Low | High (text) |
| **Animation** | Minimal (fast) | Showcase (art) | Subtle | Guided | Minimal |
| **Imagery** | Charts, memes | Art, NFTs | Graphs, reports | Illustrations | Code, diagrams |
| **Border radius** | 4-8px | Style-dependent | 4-6px | 8-12px | 2-4px |
| **Style ref** | Brody/Abloh | Kawakubo/Hadid | Vignelli/Crouwel | Cooper | Crouwel |

### 2.2 Dark Mode Design for Crypto

Most crypto audiences expect dark mode. Design considerations:
```yaml
crypto_dark_mode:
  backgrounds:
    deepest: "#0B0E11"    # Main background (Binance-like)
    card: "#141821"        # Card/surface background
    elevated: "#1E2329"    # Elevated elements
    input: "#2B3139"       # Input fields

  text:
    primary: "#EAECEF"     # Main text
    secondary: "#848E9C"   # Secondary text
    tertiary: "#5E6673"    # Disabled/placeholder
    link: "#F0B90B"        # Links (often brand accent)

  accents:
    positive: "#0ECB81"    # Green for gains/success
    negative: "#F6465D"    # Red for losses/errors
    warning: "#F0B90B"     # Yellow/gold for warnings
    info: "#1E90FF"        # Blue for informational

  borders: "#2B3139"       # Subtle borders
  hover: "rgba(255,255,255,0.04)"  # Subtle hover state

  rules:
    - "Never use pure black (#000000) — too harsh"
    - "Never use pure white (#FFFFFF) for text — too bright"
    - "Green/red for financial data is universal in crypto"
    - "Reduce image brightness by 10-15%"
    - "Shadows are minimal in dark mode — use borders or subtle glow instead"
```

---

## 3. Trust Signals for Crypto Audiences

### 3.1 Security Trust Signals
```yaml
security_trust:
  smart_contract_audit:
    display: "Badge with auditor name and date"
    placement: "Footer, security page, near connect wallet"
    auditors_recognized: ["CertiK", "Trail of Bits", "OpenZeppelin", "Consensys Diligence", "Halborn"]
    design: "Auditor logo + 'Audited by X' text + link to report"

  tvl_display:
    display: "Total Value Locked prominently shown"
    format: "$X.XXM or $X.XXB with live update indicator"
    placement: "Hero section or dashboard header"
    update: "Real-time or near-real-time"

  open_source:
    display: "GitHub link with stars/forks count"
    placement: "Header or footer"
    design: "GitHub icon + repository link"

  bug_bounty:
    display: "Bug bounty program badge with maximum payout"
    placement: "Security page, footer"

  insurance:
    display: "Coverage amount and provider"
    placement: "Near deposit/stake actions"
```

### 3.2 Team Trust Signals
```yaml
team_trust:
  team_visibility:
    doxxed_team: "Photos, names, LinkedIn links, backgrounds"
    anon_team: "Pseudonyms, track record, community vouching"
    placement: "About page, footer link"

  advisors:
    display: "Advisor photos, names, affiliations"
    placement: "About page, sometimes footer"

  investors:
    display: "VC/investor logos with round amounts (if public)"
    placement: "About page, sometimes footer"

  partnerships:
    display: "Partner logos, integration descriptions"
    placement: "Dedicated section or footer"
```

### 3.3 Community Trust Signals
```yaml
community_trust:
  social_proof:
    - "Discord member count (with active member indicator)"
    - "Twitter/X follower count"
    - "Telegram group size"
    - "Governance participation rate"

  governance:
    - "Active proposals visible"
    - "Voting history transparent"
    - "Token holder distribution"

  transparency:
    - "Treasury dashboard (public)"
    - "Regular reports/updates"
    - "Incident response history"
    - "Roadmap with progress tracking"
```

---

## 4. Community-Driven Design Patterns

### 4.1 Governance UI
```yaml
governance_ui:
  proposal_list:
    show: ["Title", "Status", "Vote count", "Time remaining", "Quorum progress"]
    filter_by: ["Active", "Passed", "Failed", "All"]
    sort_by: ["Newest", "Most votes", "Ending soon"]

  proposal_detail:
    sections: ["Description", "Discussion", "Vote breakdown", "Timeline"]
    vote_display: "Bar chart showing For/Against/Abstain"
    quorum_indicator: "Progress bar toward quorum threshold"

  voting_interface:
    actions: ["For", "Against", "Abstain"]
    wallet_integration: "Show voting power based on token balance"
    delegation: "Option to delegate voting power"
    confirmation: "Clear confirmation with vote weight displayed"

  design_principles:
    - "Transparency above all — all data visible"
    - "Status clearly indicated with color coding"
    - "Time-sensitivity communicated with countdown timers"
    - "Vote weight/power displayed before voting"
```

### 4.2 DAO Dashboard
```yaml
dao_dashboard:
  key_sections:
    - "Treasury overview (assets, allocation, inflows/outflows)"
    - "Active proposals"
    - "Member count and growth"
    - "Recent transactions"
    - "Committee/workgroup status"

  data_visualization:
    - "Pie/donut chart for treasury allocation"
    - "Line chart for treasury value over time"
    - "Bar chart for proposal activity"
    - "Timeline for recent activity"

  design_approach:
    - "Dashboard style with card-based widgets"
    - "Real-time data with last-updated timestamps"
    - "Mobile-responsive (many DAO members are mobile)"
    - "Export options for reporting"
```

### 4.3 Token-Gated Content
```yaml
token_gated:
  gate_display:
    locked_state:
      - "Clear indication of what's behind the gate"
      - "Required token/NFT displayed with image"
      - "Where to acquire the required token"
      - "Connect wallet CTA"
    unlocked_state:
      - "Smooth transition to content"
      - "Member badge/indicator"
      - "Access level display"

  design_patterns:
    - "Blurred preview of gated content (teaser)"
    - "Lock icon with unlock animation on wallet verification"
    - "Tiered access with different gate levels"
    - "Grace period indicator for expiring access"
```

---

## 5. Cultural References and Visual Language

### 5.1 Crypto Visual Vocabulary
```yaml
crypto_visual_language:
  color_meanings:
    green: "Gains, bullish, success, positive price movement"
    red: "Losses, bearish, failure, negative price movement"
    purple: "DeFi, NFTs, Web3 innovation"
    neon_green: "Matrix/hacker aesthetic, degen culture"
    gold: "Bitcoin, value, premium"
    orange: "Bitcoin (brand color), warmth"
    blue: "Ethereum (brand color), trust"

  aesthetic_references:
    cyberpunk: "Neon colors, dark backgrounds, tech-noir, Rain aesthetic"
    vaporwave: "Pastel gradients, retro-futurism, Greek statues, nostalgic"
    pixel_art: "8-bit aesthetic, retro gaming, early internet nostalgia"
    glitch: "Distorted visuals, broken aesthetics, digital artifacts"
    synthwave: "80s retro-future, grids, sunsets, neon"
    solarpunk: "Green technology, optimistic future, nature meets tech"

  meme_literacy:
    importance: "High — memes are the communication medium of crypto culture"
    integration: "Subtle references acceptable, full meme usage for degen-targeting products"
    caution: "Institutional-facing products should avoid meme references entirely"

  typography_trends:
    display: "Bold grotesque sans-serifs, variable fonts, custom display types"
    data: "Tabular-lining monospace for numbers, clear at small sizes"
    labels: "All-caps with letter-spacing for section headers"
```

### 5.2 Chain-Specific Visual Associations
```yaml
chain_aesthetics:
  bitcoin:
    color: "#F7931A (orange)"
    vibe: "Original, established, serious, store-of-value"
    design_approach: "Conservative, trustworthy, gold/orange palette"

  ethereum:
    color: "#627EEA (blue-purple)"
    vibe: "Innovation, smart contracts, DeFi hub, community"
    design_approach: "Tech-forward, purple/blue gradients, modern"

  solana:
    color: "#9945FF (purple) to #14F195 (green) gradient"
    vibe: "Fast, cheap, startup energy, young"
    design_approach: "Gradient-heavy, vibrant, energetic, mobile-first"

  polygon:
    color: "#8247E5 (purple)"
    vibe: "Scaling, Layer 2, affordable, accessible"
    design_approach: "Purple palette, clean, approachable"

  avalanche:
    color: "#E84142 (red)"
    vibe: "Fast, subnet-focused, enterprise-friendly"
    design_approach: "Red accents, clean, professional"

  arbitrum:
    color: "#28A0F0 (blue)"
    vibe: "L2 scaling, DeFi-native, technical"
    design_approach: "Blue palette, DeFi-focused, data-rich"

  base:
    color: "#0052FF (Coinbase blue)"
    vibe: "Accessible, Coinbase-backed, onboarding-friendly"
    design_approach: "Clean, friendly, blue, consumer-oriented"
```

---

## 6. Localization Considerations

### 6.1 Global Crypto Audience
```yaml
localization:
  top_markets: ["US", "India", "Nigeria", "Brazil", "Southeast Asia", "Korea", "Japan", "Turkey", "UK", "Germany"]

  language_priorities:
    tier_1: ["English", "Chinese (Simplified)", "Japanese", "Korean"]
    tier_2: ["Spanish", "Portuguese", "Turkish", "Vietnamese", "Indonesian"]
    tier_3: ["Hindi", "Arabic", "French", "German", "Russian"]

  design_considerations:
    rtl_support: "Arabic, Hebrew — full RTL layout support needed"
    cjk_typography: "Chinese/Japanese/Korean need different line heights and font stacks"
    number_formatting: "Different decimal separators (. vs ,) and thousand separators"
    date_formatting: "ISO 8601 for data, localized for display"
    currency_display: "Support multiple fiat currencies alongside crypto amounts"

  cultural_design_notes:
    asian_markets: "Higher information density accepted, trust in established brands"
    latam_markets: "Mobile-first critical, social/community features important"
    african_markets: "Low bandwidth optimization, offline capability, mobile-only users"
    middle_east: "RTL layout, conservative color/imagery in some contexts"
```

---

## 7. Mobile-First Crypto Design

### 7.1 Mobile Usage Statistics
- 60-70% of crypto users primarily use mobile
- Wallet interactions are almost entirely mobile (MetaMask, Trust Wallet, Phantom)
- Trading during commutes, breaks, and nighttime is common
- Push notifications drive re-engagement

### 7.2 Mobile-Specific Patterns
```yaml
mobile_crypto_patterns:
  wallet_connection:
    - "Deep link to mobile wallet app"
    - "WalletConnect QR code (for desktop → mobile)"
    - "In-app browser detection"
    - "Quick reconnect for returning users"

  transaction_signing:
    - "Clear transaction summary before signing"
    - "Gas fee estimation with options (slow/normal/fast)"
    - "Pending transaction indicator"
    - "Success/failure feedback with transaction hash"

  portfolio_view:
    - "Total balance prominent at top"
    - "Token list with sparkline charts"
    - "Pull-to-refresh for latest data"
    - "Quick swap/send actions per token"

  navigation:
    - "Bottom tab bar (standard for crypto apps)"
    - "Tabs: Portfolio, Trade/Swap, Explore, Activity, Settings"
    - "Quick action button (send, receive, swap)"

  performance:
    - "Skeleton loading for all data"
    - "Optimistic UI for transaction submission"
    - "Offline mode for portfolio viewing"
    - "Image lazy loading for NFT galleries"
    - "Cache token logos and metadata"

  biometric:
    - "Face ID / Touch ID for app access"
    - "Biometric confirmation for high-value transactions"
    - "Session timeout with biometric re-auth"
```

### 7.3 Mobile Touch Targets
```yaml
mobile_touch_targets:
  minimum: "44x44px (Apple HIG)"
  recommended: "48x48px (Material Design)"
  critical_actions: "56x56px+ (connect wallet, confirm transaction, swap)"
  spacing_between_targets: "8px minimum"
  thumb_zone:
    easy_reach: "Bottom 1/3 of screen"
    ok_reach: "Middle 1/3"
    hard_reach: "Top 1/3 (avoid primary actions here)"
```

---

## 8. Style Recommendations by Crypto Segment

### 8.1 Quick Reference
```yaml
crypto_style_recommendations:
  defi_protocol:
    primary: "brody"
    alternative: "abloh"
    reasoning: "Energy, technical edge, dark mode native"

  nft_marketplace:
    primary: "kawakubo"
    alternative: "hadid"
    reasoning: "Art-forward, gallery aesthetic, dramatic"

  institutional_platform:
    primary: "vignelli"
    alternative: "crouwel"
    reasoning: "Professional, data-rich, trustworthy"

  retail_exchange:
    primary: "cooper"
    alternative: "vignelli"
    reasoning: "Accessible, friendly, trustworthy"

  developer_tools:
    primary: "crouwel"
    alternative: "vignelli"
    reasoning: "Technical, information-dense, systematic"

  dao_governance:
    primary: "crouwel"
    alternative: "abloh"
    reasoning: "Transparent, data-forward, community energy"

  web3_social:
    primary: "abloh"
    alternative: "brody"
    reasoning: "Youth culture, deconstruction, identity expression"

  wallet_app:
    primary: "cooper"
    alternative: "hara"
    reasoning: "Simplicity, trust, clean interface"
```

---

## Integration Points
- **STYLE_ROUTER.md** — Crypto context triggers specific style recommendations
- **visual_psychology_knowledge.md** — Trust psychology is critical for crypto
- **vibe_design_research_knowledge.md** — Crypto competitive analysis methodology
- **brand_systems_knowledge.md** — Crypto brand building considerations
- **design_prompting_frameworks_knowledge.md** — Crypto-specific design prompts
