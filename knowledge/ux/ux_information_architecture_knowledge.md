# UX Information Architecture Knowledge

## Purpose
This file provides patterns, principles, and templates for organizing content and navigation in web interfaces. Use when structuring sites, apps, or any digital product with multiple pages or views.

---

## 1. Navigation Models

### 1.1 Hierarchical (Tree)

**Best for**: Large content sites, documentation, e-commerce with deep categories.

**Structure**:
```
Home
├── Category A
│   ├── Subcategory A1
│   │   ├── Page A1a
│   │   └── Page A1b
│   └── Subcategory A2
├── Category B
│   ├── Subcategory B1
│   └── Subcategory B2
└── Category C
```

**Rules**:
- Maximum depth: 3-4 levels. Beyond 4, users lose orientation.
- Maximum breadth: 5-9 items per level (Miller's Law, adjusted for web).
- Every page should be reachable within 3 clicks from the homepage.
- Use breadcrumbs for levels deeper than 2.

**Implementation Pattern**:
- Primary nav shows top-level categories.
- Mega menu or sidebar reveals subcategories on hover/click.
- Breadcrumbs reinforce position at all times.

### 1.2 Flat

**Best for**: Simple sites (landing pages, portfolios), single-page applications with few sections.

**Structure**:
```
Home
├── About
├── Work
├── Services
├── Blog
└── Contact
```

**Rules**:
- Maximum 7 top-level items.
- All pages are siblings; no nesting.
- Anchor links can subdivide long pages without adding hierarchy.
- Ideal when total page count is under 20.

### 1.3 Hub-and-Spoke

**Best for**: Dashboards, mobile apps, tools with distinct modes.

**Structure**:
```
Hub (Dashboard)
├── Spoke 1 (Analytics)
├── Spoke 2 (Settings)
├── Spoke 3 (Messages)
├── Spoke 4 (Profile)
└── Spoke 5 (Help)
```

**Rules**:
- Hub is always accessible (persistent nav or home button).
- Spokes are independent; navigation between spokes goes through the hub.
- Each spoke can have its own internal hierarchy.
- Ideal for task-based interfaces where users focus on one task at a time.

### 1.4 Matrix (Faceted)

**Best for**: E-commerce, search-heavy interfaces, data exploration tools.

**Structure**:
```
Content can be accessed via multiple paths:
- By category
- By tag/attribute
- By search
- By filter combination
- By date/recency
```

**Rules**:
- Every content item has multiple classification attributes.
- Users can combine filters freely.
- Provide clear filter controls with result counts.
- Always show the current filter state.
- Allow saving/sharing filter combinations.

### 1.5 Network (Associative)

**Best for**: Knowledge bases, wikis, social platforms, content discovery.

**Structure**:
- Content items link to related items.
- No strict hierarchy; navigation is exploratory.
- Tags, related content, and recommendations drive discovery.

**Rules**:
- Always provide a way to return to a known starting point.
- Show relationship context (why is this related?).
- Limit related links to 5-8 to prevent choice overload.
- Combine with search for when users have a specific target.

---

## 2. Content Organization Principles

### 2.1 Organizing Schemes

| Scheme | When to Use | Examples |
|--------|-------------|---------|
| Alphabetical | Reference content, directories | Contact lists, glossaries, API docs |
| Chronological | Time-based content | Blog posts, news, activity feeds, changelogs |
| Geographical | Location-based services | Store locators, regional content |
| Topical | Subject-area content | Documentation, learning platforms |
| Task-based | Action-oriented tools | Settings, admin panels |
| Audience-based | Multi-audience products | "For Developers" / "For Designers" / "For Managers" |
| Hybrid | Complex products | E-commerce (topical categories + faceted filtering) |

### 2.2 Card Sorting Results Application

When applying card sorting results to architecture:

1. **Open sort**: Group items by user-generated categories. Use for initial IA design.
2. **Closed sort**: Test items against predefined categories. Use for validating proposed IA.
3. **Hybrid sort**: Users can create new categories if existing ones don't fit.

**Agreement Matrix Threshold**: If 70%+ of users group two items together, they belong in the same category. If below 50%, they should be separate.

### 2.3 Content Prioritization

For each page or view, rank content by:

1. **Primary content**: The main reason users visit this page. Takes 60-70% of visual weight.
2. **Secondary content**: Supporting information that helps users act on primary content. Takes 20-30%.
3. **Tertiary content**: Nice-to-have context, related items, metadata. Takes 5-10%.
4. **Navigation/Chrome**: Persistent UI elements. Minimize visual weight.

---

## 3. Taxonomy and Labeling Best Practices

### 3.1 Label Writing Rules

- **Use user language, not system language**: "Your Orders" not "Order Management Module"
- **Be specific**: "Pricing Plans" not "Options"
- **Be consistent**: If you use "Settings" once, don't use "Preferences" elsewhere
- **Front-load keywords**: "Billing Settings" not "Settings for Billing"
- **Keep labels short**: 1-3 words for navigation, max 5 for page titles
- **Avoid jargon**: Unless the audience is exclusively technical
- **Test with users**: If 4 out of 5 users can predict what's behind a label, it works

### 3.2 Taxonomy Design Principles

- **Mutual exclusivity**: Categories should not overlap. Each item belongs in one place.
- **Collective exhaustiveness**: Categories should cover all content. No orphans.
- **Balanced depth**: Avoid categories with 1-2 items alongside categories with 50+ items.
- **Scalable structure**: Plan for 2-3x content growth without restructuring.
- **Polyhierarchy sparingly**: Allow items in multiple categories only when user mental models strongly demand it.

### 3.3 Common Label Patterns

| Purpose | Recommended Labels | Avoid |
|---------|-------------------|-------|
| Account section | Account, Profile, Settings | My Stuff, Control Panel |
| Help section | Help, Support, Contact Us | Resources (too vague) |
| Pricing | Pricing, Plans | Packages, Solutions |
| Blog/Content | Blog, Articles, News | Insights, Thought Leadership |
| Product catalog | Products, Shop, Store | Offerings, Solutions |
| Documentation | Docs, Documentation, Guides | Knowledge Base (for docs) |
| Auth actions | Sign In / Sign Up | Login / Register (less standard now) |

---

## 4. Search and Findability Patterns

### 4.1 Search Implementation Tiers

**Tier 1 - Basic** (under 100 pages):
- Simple text search with keyword matching.
- Filter by content type.
- Recent searches.

**Tier 2 - Standard** (100-1000 pages):
- Full-text search with relevance ranking.
- Auto-suggestions and autocomplete.
- Faceted filtering.
- Search within results.
- Typo tolerance.

**Tier 3 - Advanced** (1000+ pages or complex content):
- Natural language query support.
- Semantic search (meaning, not just keywords).
- Personalized ranking based on user behavior.
- Federated search across content types.
- Saved searches and alerts.

### 4.2 Search UI Patterns

- **Persistent search bar**: Always visible in the header for content-heavy sites.
- **Search icon with expandable input**: For apps where search is secondary to primary task.
- **Command palette** (Cmd+K / Ctrl+K): For power users, developer tools, and productivity apps.
- **Contextual search**: Search scoped to current section with option to expand to all.

### 4.3 No-Results Experience

Never show a blank page. Always provide:
1. Confirmation of what was searched.
2. Spelling suggestions.
3. Related/popular content.
4. Alternative navigation paths.
5. Contact/help link.

---

## 5. URL Structure Guidelines

### 5.1 URL Design Principles

- **Readable**: `/products/running-shoes` not `/products?id=12847`
- **Predictable**: Users should guess URLs. `/blog/2026/march` should work.
- **Consistent**: Use the same pattern for all similar content.
- **Lowercase**: Always. Use hyphens, not underscores.
- **Short**: Remove unnecessary words. `/docs/api/auth` not `/documentation/api-reference/authentication-guide`
- **Stable**: URLs should not change. If they must, redirect permanently (301).

### 5.2 URL Pattern Templates

```
# Pages
/{section}                          /about, /pricing, /contact
/{section}/{subsection}             /docs/getting-started
/{collection}/{item-slug}           /blog/how-to-build-a-widget
/{collection}/{category}/{item}     /products/shoes/air-max-90

# API-style (for app routes)
/{resource}                         /dashboard, /settings
/{resource}/{id}                    /projects/abc123
/{resource}/{id}/{sub-resource}     /projects/abc123/members

# Filtered views
/{collection}?filter=value          /products?category=shoes&color=red
```

### 5.3 Redirect Rules

- Changed URL: Always 301 redirect to new URL.
- Removed content: 301 to nearest relevant page, or 410 (Gone) if truly removed.
- Seasonal/temporary: 302 redirect.
- Never let a URL return 404 if it previously returned 200.

---

## 6. Breadcrumb Patterns

### 6.1 Types

- **Location-based**: Shows position in hierarchy. `Home > Products > Shoes > Running`
- **Path-based**: Shows user's actual navigation path. Less common, can be confusing.
- **Attribute-based**: Shows applied filters. `Home > Shoes > Size: 10 > Color: Black`

### 6.2 Implementation Rules

- Always start with "Home" (or site name).
- Current page is the last item, displayed as text (not a link).
- Use ">" or "/" as separator. ">" is more universally understood.
- Keep on one line. If too long, truncate middle items with "...".
- On mobile, show only the parent link ("< Back to Shoes") instead of full breadcrumb.
- Structured data: Always add `BreadcrumbList` schema markup for SEO.

---

## 7. Site Map Templates

### 7.1 SaaS Product

```
Home / Landing Page
├── Features
│   ├── Feature A (detail)
│   ├── Feature B (detail)
│   └── Feature C (detail)
├── Pricing
├── Solutions (optional, audience-based)
│   ├── For Startups
│   ├── For Enterprise
│   └── For Agencies
├── Resources
│   ├── Blog
│   ├── Documentation
│   ├── API Reference
│   ├── Changelog
│   └── Status Page
├── Company
│   ├── About
│   ├── Careers
│   ├── Press
│   └── Contact
├── Legal
│   ├── Privacy Policy
│   ├── Terms of Service
│   └── Cookie Policy
└── Auth
    ├── Sign In
    ├── Sign Up
    └── Forgot Password

[Authenticated App]
├── Dashboard
├── [Core Feature Pages]
├── Settings
│   ├── Profile
│   ├── Team
│   ├── Billing
│   ├── Integrations
│   └── API Keys
├── Notifications
└── Help / Support
```

### 7.2 E-Commerce

```
Home
├── Shop / Products
│   ├── Category A
│   │   ├── Subcategory A1
│   │   └── Product Detail Page
│   ├── Category B
│   ├── New Arrivals
│   └── Sale
├── Search Results
├── Cart
├── Checkout
│   ├── Shipping
│   ├── Payment
│   └── Confirmation
├── Account
│   ├── Orders
│   ├── Wishlist
│   ├── Addresses
│   ├── Payment Methods
│   └── Settings
├── About / Our Story
├── Contact / Support
│   ├── FAQ
│   ├── Returns & Exchanges
│   ├── Shipping Info
│   └── Contact Form
└── Legal
    ├── Privacy Policy
    ├── Terms & Conditions
    └── Return Policy
```

### 7.3 Portfolio / Personal Site

```
Home
├── Work / Projects
│   ├── Project A (case study)
│   ├── Project B (case study)
│   └── Project C (case study)
├── About
├── Blog (optional)
│   └── Post Detail
├── Services (optional)
├── Contact
└── Resume / CV (optional, PDF or page)
```

### 7.4 Blog / Content Site

```
Home (latest / featured posts)
├── Categories
│   ├── Category A (post list)
│   ├── Category B (post list)
│   └── Category C (post list)
├── Tags (tag cloud or list)
│   └── Tag Detail (filtered post list)
├── Archives (by date)
├── Post Detail
│   └── Comments
├── About
├── Authors
│   └── Author Profile
├── Newsletter / Subscribe
├── Search Results
└── Contact
```

---

## 8. Responsive IA Adaptations

### 8.1 Navigation Adaptation by Breakpoint

| Breakpoint | Pattern | Notes |
|------------|---------|-------|
| Desktop (1024px+) | Full horizontal nav, mega menus, visible sidebar | Show all primary + secondary nav |
| Tablet (768-1023px) | Condensed horizontal nav, hamburger for secondary | Reduce to primary items only |
| Mobile (below 768px) | Hamburger menu, bottom tab bar (max 5 items) | Bottom bar for frequent actions, hamburger for full nav |

### 8.2 Content Priority Shifting

On smaller screens:
- Collapse secondary content into expandable sections.
- Move tertiary content below the fold or into "More" sections.
- Maintain primary content prominence.
- Use progressive disclosure to manage information density.

---

## 9. IA Validation Checklist

Before finalizing an information architecture, verify:

- [ ] Every page is reachable within 3 clicks from home.
- [ ] Navigation labels are user-tested or use established conventions.
- [ ] No category has fewer than 2 items (merge up) or more than 9 (split).
- [ ] URL structure is clean, readable, and consistent.
- [ ] Breadcrumbs are present for all pages deeper than level 1.
- [ ] Search is available for sites with more than 50 pages.
- [ ] Mobile navigation adapts without losing access to any page.
- [ ] 404 page provides navigation alternatives.
- [ ] Structured data (schema.org) is planned for breadcrumbs, navigation, and site links.
- [ ] Content prioritization is defined for every page template.

---

## Version
Last updated: 2026-03-20
Schema version: 2.0
