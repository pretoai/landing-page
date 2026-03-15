# Product Marketing Context — Preto.ai

## Product Overview
- **Name:** Preto.ai
- **One-liner:** See where every AI dollar goes. Cut 40–60% without changing your code.
- **Category:** LLM cost intelligence platform / AI FinOps infrastructure
- **URL:** https://preto.ai
- **Dashboard:** https://app.preto.ai
- **Status:** Live — open beta, self-serve signup, free tier available

## How It Works
Preto is a transparent proxy that sits between your app and your LLM provider (OpenAI, Anthropic, NVIDIA). One base URL change — no SDK, no agent, no architecture changes. Every request is logged with cost, model, latency, and custom tags (feature, user, environment). The proxy adds <50ms latency at p95. Async logging means analysis never blocks the critical path.

After 24 hours of traffic, Preto runs 5 AI analysis rules and generates ranked optimization recommendations with projected dollar savings per recommendation. It also tracks savings over time as you implement recommendations — "Money saved: $4,234" is the hero dashboard metric.

## Integration
```python
# Before
client = OpenAI(base_url="https://api.openai.com/v1")

# After — that's it
client = OpenAI(
    base_url="https://proxy.preto.ai/v1/openai",
    default_headers={"X-Preto-Key": "pk_live_your_key_here"}
)

# Also works for Anthropic
# base_url="https://proxy.preto.ai/v1/anthropic"
```

Optional cost attribution headers:
- `X-Preto-Feature: chat-assistant` — cost by feature
- `X-Preto-User-Id: user_42` — cost by end user
- `X-Preto-Environment: production` — cost by environment

## Target Customer
- **Primary:** Small AI teams (10–50 people) at seed/Series A startups
- **Monthly LLM spend:** $5,000–$50,000/month on API calls
- **Decision maker:** Engineering Manager or CTO (can approve $99–$399/month without CFO)
- **Secondary:** Indie hackers and solo devs spending $100–$1,000/month (free tier)

## Customer Pain Points
1. "We're spending $15K/month on OpenAI and I can't tell the CFO which feature costs the most."
2. "We know GPT-4 is expensive but we don't know which calls actually need it."
3. "Our AI costs are growing 40% month over month and nobody owns it."
4. "We tried to build internal cost tracking — it took weeks and still doesn't have recommendations."
5. "We got a surprise $10K bill and had no budget controls in place."

## Key Features
1. **Real-time cost tracking** — by model, feature, user, environment. Not just a monthly total.
2. **AI-powered recommendations** — 5 rules: model downgrade, duplicate caching, cheaper embeddings, prompt optimization, rate limit waste. Each with projected monthly savings.
3. **Savings dashboard** — hero metric is "Money Saved: $X" not "Money Spent: $X". Tracks savings over time as recommendations are implemented.
4. **Budget enforcement** — soft cap (alert + continue) or hard block (reject requests at proxy when spend exceeds cap). Only proxy-layer cost tool that does this.
5. **Multi-provider** — OpenAI, Anthropic, NVIDIA through one dashboard. One proxy, multiple providers.

## Recommendation Rules (the AI engine)
| Rule | What It Detects | Example |
|------|----------------|---------|
| Model Downgrade | Expensive model used for simple tasks (<500 tokens) | "2,300 req/day use GPT-5 for tasks GPT-5 Mini handles. Save $1,240/mo." |
| Duplicate Caching | Same prompt sent 3+ times (via prompt hash) | "47 unique prompts repeated avg 8x each. $342/mo wasted." |
| Cheaper Embeddings | text-embedding-3-large used for short texts (<500 tokens) | "Switch to text-embedding-3-small. Save $180/mo, <2% quality loss." |
| Prompt Optimization | Bloated prompts: >2000 input tokens, <500 output tokens | "Customer-chat prompts average 2,400 input tokens. 40% reduction achievable." |
| Rate Limit Waste | HTTP 429 errors (rate limited requests) | "67 rate-limited requests/day. Implement exponential backoff." |

## Pricing
| Tier | Price | Requests | Users | Key Features |
|------|-------|----------|-------|-------------|
| Free | $0/forever | 10K/month | 1 | Cost tracking, basic recommendations |
| Pro | $99/month | 250K/month | 5 | Full recommendations, alerts, 90-day retention |
| Business | $399/month | 2M/month | Unlimited | Budget enforcement, SSO, 1-year retention |
| Scale | $999/month | Unlimited | Unlimited | Priority support, custom integrations, dedicated onboarding |

**Value proposition:** Pro pays for itself the first time you implement a recommendation. If you're spending $5K+/month on LLMs and Preto finds even 10% savings, that's $500/month saved for a $99 tool.

## Competitive Positioning

### vs Helicone
Helicone shows you what you spent. Preto tells you what to do about it and tracks the money you got back. Helicone is the speedometer; Preto is the fuel optimizer. Helicone also doesn't enforce budgets at the proxy layer.

### vs Langfuse
Langfuse is an observability + prompt engineering tool (traces, evals, prompt management). Cost tracking exists but isn't the focus. Preto is purpose-built for cost optimization — recommendations, savings tracking, budget enforcement. Different tools for different problems.

### vs OpenRouter
OpenRouter is an API gateway — you send requests through them, they pick the model, you pay OpenRouter. Preto is a cost intelligence layer — you keep your own API keys and provider relationships. OpenRouter routes. Preto optimizes. They can work together: route through OpenRouter, observe through Preto.

### vs LangSmith
LangSmith is prompt engineering and evaluation focused. Cost tracking is secondary. No recommendations, no budget enforcement, no savings tracking.

### vs Datadog LLM Monitoring
Enterprise pricing, complex setup, cost is an add-on to their APM platform. Preto is purpose-built for LLM costs, 1-line setup, starts free.

## Brand & Voice

### Visual Identity
- **Primary color:** #00D4AA (teal/mint)
- **Background:** Dark theme (#060B18)
- **Card background:** #0D1425
- **Typography:** DM Sans (body), JetBrains Mono (code)
- **Tone:** Dark, technical, premium infrastructure feel

### Voice Guidelines
- **Direct and specific.** Say "$1,240/month" not "significant savings." Say "2,300 requests/day" not "many requests."
- **Technical but accessible.** Audience is engineers, not executives. They want to see code snippets, architecture details, latency numbers.
- **Show, don't pitch.** Lead with data and examples. The recommendation card on the landing page is more convincing than any tagline.
- **Honest about limitations.** "Coming soon" is fine. "Best in class" without evidence is not.
- **No buzzwords.** Don't say "AI-powered" without showing what the AI actually does (5 specific rules). Don't say "enterprise-grade" — say "<50ms p95 latency, 5,000+ req/s."

### Words We Use
- "Cost intelligence" (not "cost management" or "cost monitoring")
- "Savings engine" (not "dashboard" or "observability tool")
- "Transparent proxy" (not "middleware" or "gateway")
- "One line change" / "one URL change" (not "easy integration")
- "Recommendations" (not "insights" or "suggestions")

### Words We Avoid
- "AI-powered" as a standalone claim (always specify what the AI does)
- "Enterprise-grade" (show the specs instead)
- "Revolutionary" / "game-changing" / "cutting-edge"
- "Democratize" / "leverage" / "synergy"
- "Just" as in "just change your URL" (undermines the engineering work)

## Technical Stack
- **Proxy:** Go (goroutine concurrency, chi router, <50ms p95, 5,000+ req/s, 12MB Docker image)
- **Analytics:** ClickHouse (MergeTree, materialized views for hourly aggregation)
- **Recommendation engine:** Python/FastAPI (5 rule-based detection rules, nightly Celery job)
- **Cache/rate limiting:** Redis (auth caching, rate limiting, budget enforcement counters)
- **Auth/config:** PostgreSQL
- **Dashboard:** React/TypeScript
- **Deployment:** Docker, Kubernetes-ready

## Current Model Pricing (March 2026)
Key models Preto tracks:

**OpenAI:**
- GPT-5: $1.25/$10.00 per 1M tokens (flagship)
- GPT-5 Mini: $0.25/$2.00 per 1M tokens (budget flagship)
- GPT-4o: $2.50/$10.00 per 1M tokens (prev-gen)
- GPT-4o Mini: $0.15/$0.60 per 1M tokens (budget prev-gen)
- GPT-4.1: $2.00/$8.00 per 1M tokens (1M context)
- GPT-4.1 Nano: $0.10/$0.40 per 1M tokens (cheapest)
- GPT-4: $30.00/$60.00 per 1M tokens (LEGACY — 24x more expensive than GPT-5)

**Anthropic:**
- Claude Opus 4.6: $5.00/$25.00 per 1M tokens
- Claude Sonnet 4.6: $3.00/$15.00 per 1M tokens
- Claude Haiku 4.5: $1.00/$5.00 per 1M tokens
- Claude Opus 4.1: $15.00/$75.00 per 1M tokens (LEGACY — 67% more expensive than 4.6)

## Key Metrics & Proof Points
- Proxy latency: <50ms p95
- Throughput: 5,000+ requests/second per instance
- Docker image: 12MB
- Setup time: Under 10 minutes
- Typical savings found: 40–60% of LLM spend
- Time to first recommendation: 24 hours after traffic starts

## Founder
- **Name:** Gaurav Dagade
- **Background:** 11 years engineering leadership, currently Engineering Manager at Bynry
- **Location:** Pune, India
- **Email:** gaurav@preto.ai

## Signup & Onboarding Flow
1. User signs up at app.preto.ai (email or Google/GitHub OAuth)
2. Onboarding Step 1: See proxy URL + get API key + code snippets (Python, Node.js, cURL)
3. Onboarding Step 2: Send first request, see it appear in real-time
4. Onboarding Step 3: Learn about optional tagging headers (X-Preto-Feature, etc.)
5. Dashboard: Data flowing, costs visible, recommendations appear within 24 hours

## Content & SEO Targets
- Primary keywords: "LLM cost optimization", "OpenAI cost tracking", "reduce OpenAI costs", "LLM API pricing 2026"
- Blog planned: "The Real Cost of Every LLM API in 2026" (complete pricing guide)
- Target audience for content: CTOs and engineering managers at AI startups searching for cost solutions

## Active Campaigns (March 2026)
- LinkedIn DMs + posts (primary channel, targeting AI startup eng managers)
- Cold email (YC companies, GitHub OpenAI repo contributors)
- Reddit (r/MachineLearning, r/OpenAI — comment-first, build karma)
- Hacker News Show HN planned for Week 4
- Blog + Dev.to cross-posting starting Week 3