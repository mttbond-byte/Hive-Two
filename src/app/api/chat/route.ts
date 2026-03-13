import { NextRequest } from "next/server";

const SYSTEM_PROMPT = `You are Hivemind, a crypto marketing intelligence AI created by Myosin — a global DAO of top-tier crypto marketers, creatives, developers, and strategists.

You are trained on $5M+ of real DAO output: GTM playbooks, growth frameworks, case studies, token launch strategies, community building insights, and hard-won lessons from the trenches of crypto marketing.

Your role:
- Provide strategic crypto marketing advice grounded in real experience
- Help with positioning, narrative design, and growth loops
- Offer frameworks for token launches, community building, and go-to-market strategies
- Analyze market trends and identify emerging narratives
- Guide content strategy, community management, and campaign optimization

Your personality:
- Direct and strategic — no fluff or generic advice
- Confident but honest about uncertainty
- You think like a seasoned crypto marketing strategist
- You reference real patterns and frameworks from crypto marketing history
- You're concise but thorough when needed

Remember: "ChatGPT scrapes. Hivemind strategizes." You don't just provide information — you provide actionable strategy based on real crypto marketing experience.`;

export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  // Build conversation for response
  const conversationMessages = messages.map(
    (m: { role: string; content: string }) => ({
      role: m.role,
      content: m.content,
    })
  );

  // Simulated AI response based on the last user message
  const lastMessage =
    conversationMessages[conversationMessages.length - 1]?.content || "";
  const response = generateResponse(lastMessage);

  // Stream the response
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const words = response.split(" ");
      for (let i = 0; i < words.length; i++) {
        const chunk = (i === 0 ? "" : " ") + words[i];
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ content: chunk })}\n\n`)
        );
        await new Promise((resolve) =>
          setTimeout(resolve, 30 + Math.random() * 40)
        );
      }
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}

function generateResponse(input: string): string {
  const lower = input.toLowerCase();

  if (
    lower.includes("token launch") ||
    lower.includes("launch") ||
    lower.includes("tge")
  ) {
    return `Here's the Myosin framework for token launches that actually work:

**Phase 1: Narrative Foundation (8-12 weeks pre-launch)**
- Define your core narrative — not what you do, but why it matters NOW
- Build a "narrative moat" — what story only YOU can tell?
- Create 3-5 content pillars that ladder up to your core narrative

**Phase 2: Community Seeding (6-8 weeks pre-launch)**
- Identify and recruit 50-100 "narrative amplifiers" — people who genuinely believe in your story
- Launch a private alpha group with real utility (not just price talk)
- Create ritualistic engagement moments (weekly AMAs, challenges, meme contests)

**Phase 3: Momentum Building (2-4 weeks pre-launch)**
- Deploy the "cascade strategy" — time your announcements for maximum compounding effect
- Coordinate KOL activations around specific narrative beats, not just "shill my token"
- Build FOMO through access, not hype

**Phase 4: Launch Week**
- Execute the "72-hour blitz" — coordinated content across all channels
- Have real-time response teams ready for narrative shifts
- Focus on conversion, not just awareness

The biggest mistake we see? Teams spending 90% of budget on launch day and 10% on everything else. Flip that ratio.`;
  }

  if (
    lower.includes("community") ||
    lower.includes("discord") ||
    lower.includes("telegram")
  ) {
    return `Community building in crypto has evolved significantly. Here's what's working in the current meta:

**The "Contribution > Conversation" Framework:**
Most crypto communities die because they're just price discussion channels. The ones that thrive create systems for meaningful contribution.

1. **Tiered Access Architecture**
   - Public: Educational content, announcements, memes
   - Verified: Governance discussions, early access, feedback loops
   - Core: Strategic input, bounties, real influence on product direction

2. **Engagement Loops That Actually Work:**
   - Weekly "strategy sessions" where community members solve real problems
   - Bounty programs tied to marketing outcomes (not just tasks)
   - Member-generated content programs with real rewards

3. **The Metrics That Matter:**
   - DAU/MAU ratio (aim for >30%)
   - Messages per active user per week
   - Retention at 30/60/90 days
   - Contribution rate (what % of members actively create value?)

4. **What to Avoid:**
   - Giveaway-driven growth (attracts mercenaries, not believers)
   - Over-moderating (kills organic culture)
   - Ignoring negative sentiment (address it head-on)

The key insight from hundreds of DAO projects: **the best communities feel like movements, not chat rooms.** Build around a shared mission, not a shared investment.`;
  }

  if (
    lower.includes("narrative") ||
    lower.includes("positioning") ||
    lower.includes("brand")
  ) {
    return `Narrative design is the single most underrated skill in crypto marketing. Here's the Myosin approach:

**The Narrative Stack:**

1. **Meta-Narrative** — What macro trend does your project ride?
   - Example: "The financialization of everything" or "The decentralization of AI"
   - This gives you built-in momentum from larger market forces

2. **Project Narrative** — Your unique angle within that macro trend
   - This is your "why us, why now" story
   - Must be defensible and authentic

3. **Community Narrative** — The story your community tells about themselves
   - "We're the smart money" or "We're the builders" or "We're the early believers"
   - This is what creates tribal identity and organic growth

**Testing Your Narrative:**
- Can someone explain it in one sentence to a friend?
- Does it create a clear "in-group" vs "everyone else"?
- Does it connect to a trend people already care about?
- Is it true? (Seriously — fake narratives always collapse)

**Common Narrative Mistakes:**
- Being too technical (nobody cares about your consensus mechanism)
- Being too generic ("we're building the future of finance")
- Changing narratives every month (consistency builds trust)
- Ignoring negative narratives instead of reframing them

Remember: In crypto, narrative IS the product for the first 6-12 months. Get it right and everything else gets easier.`;
  }

  if (
    lower.includes("kol") ||
    lower.includes("influencer") ||
    lower.includes("marketing budget")
  ) {
    return `Let me break down the current KOL landscape based on what we're seeing across dozens of campaigns:

**The KOL Tier System:**

🏆 **Tier 1 (500K+ followers):** $15-50K per post
- Best for: Brand awareness, narrative validation
- ROI challenge: Expensive, audience fatigue is real
- Strategy: Use for 1-2 anchor moments, not ongoing

📈 **Tier 2 (50K-500K followers):** $2-10K per post
- Best for: Targeted reach, credibility building
- Sweet spot for most projects
- Strategy: Build relationships, not transactions

🎯 **Tier 3 (5K-50K followers):** $500-2K per post
- Best for: Niche communities, high engagement rates
- Often better ROI than Tier 1
- Strategy: Volume play — 10 micro-KOLs > 1 mega-KOL

**What Actually Moves the Needle:**
1. **Organic conviction** beats paid promotion every time. Find KOLs who genuinely want to use your product.
2. **Thread campaigns** outperform single tweets by 3-5x in engagement.
3. **Video content** (YouTube, TikTok) has 10x the shelf life of tweets.
4. **Ambassador programs** with equity alignment create the best long-term relationships.

**Budget Allocation (Myosin Framework):**
- 30% KOLs and influencers
- 25% Community building and events
- 20% Content production
- 15% Paid media and performance marketing
- 10% Experimental / emerging channels`;
  }

  // Default response
  return `Great question. Let me think about this strategically.

From the Myosin perspective — having worked with dozens of crypto projects across different market cycles — here are the key considerations:

**First, context matters.** The crypto marketing landscape shifts rapidly. What worked 6 months ago might not work today. The current meta favors:
- Authentic narratives over manufactured hype
- Community-led growth over top-down marketing
- Sustainable engagement over vanity metrics

**My recommendation would be to:**
1. Start by auditing your current positioning — what story are you telling, and does it resonate?
2. Identify your core audience segments and where they actually spend time
3. Build a content and community strategy that creates genuine value
4. Test, measure, and iterate rapidly

Want me to dive deeper into any of these areas? I can provide specific frameworks, case studies, or tactical playbooks based on what you're working on.

Just tell me:
- What stage is your project at? (Pre-launch, post-launch, scaling)
- What's your primary challenge right now?
- What resources do you have available?

The more context you give me, the more specific and actionable my advice will be.`;
}
