# REI Calc — Launch Plan

A step-by-step playbook to take your 21-calculator site from preview to a live, monetized property that earns passive ad income and pulls in organic Google traffic.

Built for: **Springfield, MO** real estate entrepreneur. Written so you can do every step yourself, or hand pieces to me.

---

## The 30-second version

1. **Buy a domain** (~$10/yr) and **host it free** on Cloudflare Pages.
2. **Add 3 legal/trust pages** (Privacy, About, Contact) — these are required for AdSense.
3. **Apply to Google AdSense** once the site looks finished and has those pages.
4. **Publish 8–12 supporting articles** so calculators actually rank on Google.
5. **Submit to Google Search Console**, build a few backlinks, and let it compound.

Total out-of-pocket to launch: **~$10–15/year** (just the domain). Everything else is free.

---

## Phase 1 — Domain + Hosting (Day 1, ~1 hour)

### Pick a domain name
Short, brandable, keyword-friendly. Ideas:
- `reicalc.com` / `reicalc.io`
- `dealmathpro.com`
- `rentalnumbers.com`
- `crunchmydeal.com`
- `investorcalcs.com`

A keyword in the name (like "calc," "rental," "deal") gives a small SEO nudge and tells visitors what you do. Check availability at the registrar below.

### Buy it (cheapest, no renewal traps in 2026)
| Registrar | .com price | Notes |
|---|---|---|
| **Cloudflare Registrar** | ~$9.15–10.46/yr | At-cost, zero markup, never marks up on renewal. Best long-term. ([Names.Center](https://names.center/cheap-domain-names.html), [Instant Domain Search](https://instantdomainsearch.com/learn/guides/best-domain-registrars-2026)) |
| **Porkbun** | ~$8–10/yr | Cheapest legit standard price, great UI, free WHOIS privacy. ([Names.Center](https://names.center/cheap-domain-names.html)) |
| **Namecheap** | ~$6/yr year 1 | Lowest first-year promo, then ~$15 renewal. ([DEV Community](https://dev.to/devtoolpicks/namecheap-vs-porkbun-vs-cloudflare-registrar-vs-godaddy-for-indie-hackers-in-2026-35cd)) |

**Recommendation:** Buy at **Cloudflare Registrar** — because you'll host on Cloudflare Pages anyway, domain + DNS + hosting all live in one dashboard with the least setup friction.

### Host it free on Cloudflare Pages
Cloudflare Pages is the clear 2026 winner for a static site like this: **unlimited bandwidth**, unlimited requests, free SSL, global 300+ city CDN, DDoS protection, and up to 100 custom domains — all on the permanent free tier, no credit card required. ([Pressless](https://pressless.io/blog/host-website-free-2026), [AgentDeals](https://agentdeals.dev/hosting-free-tier-comparison-2026))

Unlike Vercel (100 GB/mo cap) and Netlify (usage-credit cap), Cloudflare has **no bandwidth ceiling** — so a viral TikTok or Reddit spike can't knock your site offline or hit you with a bill. ([Dmytro Klymentiev](https://klymentiev.com/blog/free-website-hosting))

**Setup steps:**
1. Create a free GitHub account and push the `rei-calc` folder to a repo (I can prep this for you).
2. In Cloudflare dashboard → **Workers & Pages** → **Create** → connect the GitHub repo.
3. Build settings: no build command needed (it's plain HTML/CSS/JS), output directory = root.
4. Deploy → you get a free `yourproject.pages.dev` URL instantly.
5. **Custom domains** → **Set up a domain** → enter your domain. Since it's registered at Cloudflare, it auto-configures DNS and SSL and flips to "Active" in minutes. ([Cloudflare docs](https://developers.cloudflare.com/pages/configuration/custom-domains/))

> Alternative: You can also deploy straight from here via the **Vercel connector** if you prefer Vercel's dashboard — just note the 100 GB/mo free bandwidth cap.

---

## Phase 2 — Make it AdSense-ready (Day 1–2, ~2 hours)

Google reviews your **whole site**, not just one page. The bar is "original, useful content" plus a few required pages. There is **no minimum traffic and no domain-age requirement** — those are myths. ([TheGuideX](https://theguidex.com/resources/google-adsense-approval))

### Required before you apply
- [ ] **Privacy Policy** page — mandatory, must mention cookies and third-party (ad) data collection. This is the #1 non-negotiable. ([TheGuideX](https://theguidex.com/resources/google-adsense-approval))
- [ ] **About** page — who you are, what the site does, why it's trustworthy.
- [ ] **Contact** page — a real email or contact form.
- [ ] Clear navigation (you already have this — footer + homepage grid).
- [ ] No placeholder/"under construction" pages (a common rejection reason). ([TheGuideX](https://theguidex.com/resources/google-adsense-approval))

I can generate all three pages in your site's exact style and wire them into the footer. Your ad slots and legal disclaimer are already in place.

### Apply
1. Go to google.com/adsense → sign up with your domain.
2. Paste the AdSense verification snippet into your `<head>` (I'll do this).
3. Wait for review — usually **a few days to ~2 weeks**; a clean site often clears in under a week. **Do not cancel and reapply** if it's slow — that sends you to the back of the queue. ([TheGuideX](https://theguidex.com/resources/google-adsense-approval))
4. Once approved, add `ads.txt` and replace the "Advertisement" placeholders with real ad units.

### What you can realistically earn
Ad income scales with **pageviews × RPM** (revenue per 1,000 views). Finance/real-estate is one of the **highest-paying niches**:

| Traffic (monthly pageviews) | AdSense (~$10–20 RPM, finance) | Est. monthly |
|---|---|---|
| 10,000 | $10–20 | **$100–200** |
| 50,000 | $10–20 | **$500–1,000** |
| 100,000 | $10–20 | **$1,000–2,000** |

Finance/B2B sites run **$15–50 RPM** on premium networks vs. $5–20 for general content. Once you hit ~**50K sessions/month you can switch to Mediavine** (or ~10K pageviews for Ezoic), which typically pays **2–5× more than AdSense** at the same traffic. ([Ecom Calc Tools](https://ecomcalctools.com/publisher/))

> Reality check: the first few months are about building traffic, not income. AdSense is the floor; the real upside is the premium-network jump once traffic grows.

---

## Phase 3 — SEO so people actually find it (Weeks 1–8, ongoing)

A calculator alone doesn't rank — Google needs **words on the page** to understand it. The winning pattern for tool sites is **"calculator + supporting content."** ([Wisp](https://www.wisp.blog/blog/the-ultimate-guide-to-ranking-calculator-tools-seo-strategies-that-actually-work))

You already have a big head start: every calculator has an **explainer with the formula** beneath it. That's exactly what tool-SEO guides recommend. Here's how to build on it.

### 3a. Technical foundation (Week 1)
- [ ] Add a `sitemap.xml` and `robots.txt` (I can generate both).
- [ ] Verify the site in **Google Search Console** and submit the sitemap — this is how Google discovers and indexes every calculator page.
- [ ] Confirm each calculator's deep-link (`#mortgage`, `#brrrr`, etc.) has a **unique title + meta description** (you have per-page titles already — worth double-checking each renders for crawlers).
- [ ] Page speed: already excellent (static, no framework) — a ranking advantage.

> Note: your calculators live at hash routes (`/#mortgage`). Google can index these, but **dedicated URL paths** (`/mortgage-calculator/`) rank noticeably better. Converting the top 5–6 calculators to their own real pages is the single highest-impact SEO upgrade. I can restructure this for you.

### 3b. Keyword targeting (Week 1–2)
Each calculator should target one primary phrase people actually search. Examples:
- Mortgage → "mortgage payment calculator"
- Cap Rate → "cap rate calculator"
- BRRRR → "BRRRR calculator"
- 1031 → "1031 exchange calculator"
- STR → "airbnb income calculator" / "short term rental calculator"

Long-tail = easier wins. "rental property cash on cash return calculator" is far easier to rank than "calculator." Beef up each explainer to **300–600 words** with a how-to, an example calculation, and the primary keyword in the H1, first paragraph, and meta description. ([Wisp](https://www.wisp.blog/blog/the-ultimate-guide-to-ranking-calculator-tools-seo-strategies-that-actually-work))

### 3c. Supporting blog content (Weeks 2–8)
Publish 8–12 articles that answer questions and **link into your calculators**. This is what earns rankings and gives Google "original, useful content" for AdSense. Starter list:
1. "What Is a Good Cap Rate for Rental Property?" → links to Cap Rate calc
2. "The 70% Rule for House Flipping, Explained" → Fix & Flip calc
3. "BRRRR Method: A Step-by-Step Guide" → BRRRR + Seasoning calcs
4. "How Much Can You Make on Airbnb?" → STR calc
5. "1031 Exchange Rules and Deadlines" → 1031 calc
6. "DSCR Loans for Investors: How They Work" → DSCR calc
7. "Cash-on-Cash Return vs. Cap Rate" → both calcs
8. "How Cost Segregation Saves Landlords Thousands" → Cost Seg calc
9. "Rent vs. Buy: How to Run the Numbers" → Rent vs. Buy calc
10. "Springfield, MO Rental Market Guide" ← local angle, ties to your expertise

I can draft these in your voice — 1 or 2 at a time.

### 3d. Off-page (ongoing, low effort)
- Post genuinely helpful answers in **r/realestateinvesting, r/landlord, BiggerPockets forums** with a link to the relevant calculator (no spam — answer the question, drop the tool).
- Share individual calculators on **TikTok/YouTube Shorts** ("watch me run a BRRRR deal in 30 seconds") — plays directly to your existing content strengths and audience.
- List the site in free tool directories.

---

## Phase 4 — Launch checklist (the order to do it in)

**Week 1**
- [ ] Buy domain (Cloudflare) + connect Cloudflare Pages
- [ ] Add Privacy Policy, About, Contact pages
- [ ] Add sitemap.xml + robots.txt
- [ ] Verify in Google Search Console, submit sitemap
- [ ] Apply to AdSense

**Weeks 2–4**
- [ ] Convert top 5–6 calculators to dedicated URL pages
- [ ] Expand explainers to 300–600 words with keywords
- [ ] Publish first 3–4 supporting articles
- [ ] Start Reddit/BiggerPockets participation + first Shorts

**Weeks 5–8**
- [ ] Publish remaining articles
- [ ] Once AdSense approved, place real ad units + ads.txt
- [ ] Monitor Search Console for which calculators gain impressions; double down on those

**Month 3+**
- [ ] At ~50K sessions/mo, apply to Mediavine for 2–5× ad revenue
- [ ] Consider an email capture ("Get our free deal-analysis spreadsheet") to build a list you own

---

## Cost summary

| Item | Cost |
|---|---|
| Domain (Cloudflare, at-cost) | ~$10/year |
| Hosting (Cloudflare Pages) | **$0 — unlimited bandwidth** |
| SSL / CDN / DDoS | **$0 — included** |
| Google Search Console | **$0** |
| Google AdSense | **$0** (you earn, you don't pay) |
| **Total to launch** | **~$10–15/year** |

---

## What I can build for you next
- The **Privacy / About / Contact** pages (AdSense-ready), in your site's style
- **sitemap.xml + robots.txt**
- Convert calculators to **dedicated SEO URL pages** with expanded content
- A **GitHub repo + Cloudflare Pages** deploy walkthrough (or I prep the repo for you)
- **Draft the supporting articles**, one or two at a time

*Disclaimer: earnings figures are industry estimates, not guarantees. Actual results depend on traffic, niche, and ad performance.*
