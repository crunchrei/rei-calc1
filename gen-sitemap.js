/* Supporting articles for SEO. Each links to its matching calculator.
   Voice: practical, investor-to-investor, no fluff. */
const ARTICLES = [
  {
    slug: 'good-cap-rate-rental-property',
    calc: 'cap',
    title: 'What Is a Good Cap Rate for Rental Property?',
    dek: 'The honest answer is "it depends" — but here are the real 2026 ranges, and how to know if a deal is actually good.',
    date: '2026-07-28',
    read: '6 min read',
    tag: 'Analysis',
    body: `
<p class="lead">If you've spent any time looking at rental deals, you've heard the question a hundred times: "What's a good cap rate?" And the answer that drives everyone crazy is: it depends. But that's not a cop-out — once you understand what it depends <em>on</em>, you can size up a deal in about ten seconds.</p>

<h2>First, what cap rate actually measures</h2>
<p>Cap rate is your property's unleveraged annual return — the income it throws off before you factor in any mortgage. The formula is simple:</p>
<div class="formula">Cap Rate = Net Operating Income ÷ Purchase Price</div>
<p>Net operating income (NOI) is all your rental income minus operating expenses — taxes, insurance, management, maintenance, vacancy — but <b>before</b> your loan payment. Because it ignores financing, cap rate lets you compare two properties on equal footing, no matter how each one is financed. You can run any deal in seconds with the <a href="#cap" data-goto="cap">cap rate calculator</a>.</p>

<h2>The 2026 ranges by property type</h2>
<p>As of early 2026, the national average multifamily cap rate sits around 5.6%–5.8%, holding remarkably steady after peaking near 6.2% in 2024 (<a href="https://www.lev.com/blog/multifamily-cap-rates-2026" target="_blank" rel="noopener">Lev market intel</a>, <a href="https://www.818capitalpartners.com/insights/multifamily-cap-rates-q1-2026" target="_blank" rel="noopener">818 Capital Partners</a>). Here's the rough breakdown reported by CBRE, Marcus &amp; Millichap, and CoStar for stabilized properties (<a href="https://arvcalc.com/blog/good-cap-rate-rental-property/" target="_blank" rel="noopener">ARV Calc</a>):</p>
<ul>
  <li><b>Single-family rentals:</b> 4.5%–6.5% typical, 6%–7% is good, 7%+ is excellent</li>
  <li><b>Small multifamily (2–4 units):</b> 5%–7.5% typical, 7%–8% is good</li>
  <li><b>Class A, primary markets:</b> 4.5%–5.5%</li>
  <li><b>Class B, secondary markets:</b> 5.5%–7%</li>
  <li><b>Class C, tertiary markets:</b> 7%–9%+</li>
</ul>

<h2>Why geography beats every rule of thumb</h2>
<p>Here's the part people miss: a 5% cap rate is strong in Manhattan and weak in Memphis. Tier-1 gateway markets like New York, LA, and Miami trade in the 4.5%–5.5% range because investors accept lower yields for safety and appreciation. Value markets in the Midwest — Indianapolis, Kansas City, Cleveland, Memphis — routinely hit 6.5%–7.8% because the upside is cash flow, not appreciation (<a href="https://www.818capitalpartners.com/insights/multifamily-cap-rates-q1-2026" target="_blank" rel="noopener">818 Capital Partners</a>).</p>
<p>For a market like <b>Springfield, Missouri</b> and similar cash-flow metros, I'd want to see something in the high-6s to 8% on a solid property. If a local deal is penciling at 4.5%, either the numbers are wrong or you're paying a coastal price in a cash-flow town.</p>

<h2>Higher cap rate isn't automatically better</h2>
<p>A sky-high cap rate is often the market pricing in risk — a rough neighborhood, deferred maintenance, or shaky tenants. A 9% cap in a declining area can be a worse investment than a 6% cap in a growing one. Cap rate tells you the yield; it doesn't tell you the risk. Use it as a starting screen, then dig into the location, the condition, and the tenant quality.</p>

<h2>The bottom line</h2>
<p>A "good" cap rate is one that beats what you'd get on a comparable property in the same market, with acceptable risk, and that hits your personal return target. Don't chase a national average — benchmark against your own market. Run your deal through the <a href="#cap" data-goto="cap">cap rate calculator</a>, compare it to recent comparable sales, and you'll know fast whether it's a buy.</p>
`
  },
  {
    slug: '70-percent-rule-house-flipping',
    calc: 'flip',
    title: 'The 70% Rule for House Flipping, Explained',
    dek: 'The one-line formula that keeps flippers from overpaying — plus when to bend it and when it will burn you.',
    date: '2026-07-28',
    read: '5 min read',
    tag: 'Strategy',
    body: `
<p class="lead">If you flip houses, the 70% rule is the first piece of math you should run on every deal — before you fall in love with the kitchen, before you picture the after photos. It's a guardrail that stops you from overpaying, and it takes about fifteen seconds.</p>

<h2>The rule in one line</h2>
<p>Never pay more than 70% of the after-repair value, minus your repair costs.</p>
<div class="formula">Max Offer = (ARV × 0.70) − Repair Costs</div>
<p>ARV is the <b>after-repair value</b> — what the house will sell for once it's fixed up, based on comparable sales. That's the number everything hinges on. Plug your numbers into the <a href="#flip" data-goto="flip">fix &amp; flip calculator</a> and it does this instantly.</p>

<h2>A worked example</h2>
<p>Say the ARV is $425,000 and the place needs $100,000 in repairs:</p>
<ul>
  <li>70% of $425,000 = <b>$297,500</b></li>
  <li>Subtract $100,000 in repairs = <b>$197,500</b></li>
</ul>
<p>So $197,500 is the most you'd offer before repairs (<a href="https://www.reddit.com/r/FirstTimeHomeBuyer/comments/1eq3jcc/can_someone_explain_the_70_percent_rule_in_regard/" target="_blank" rel="noopener">r/FirstTimeHomeBuyer</a>). Anything above that and you're eating into your margin.</p>

<h2>Where does the other 30% go?</h2>
<p>That 30% isn't pure profit — it's your buffer for everything the ARV math ignores: closing costs on both ends, holding costs (loan interest, taxes, insurance, utilities while you renovate), agent commissions when you sell, and finally your actual profit (<a href="https://www.amerisave.com/learn/the-rule-in-house-flipping-what-it-means-for-real-estate-investors-in" target="_blank" rel="noopener">Amerisave</a>). The rule bakes in a cushion so a surprise doesn't wipe you out.</p>

<h2>When flippers bend the rule</h2>
<p>In a hot market with fast sales and reliable comps, experienced flippers sometimes stretch to 75% or even 80% of ARV. That can work — but understand you're shrinking your safety net every time you do. A single bad appraisal, a permit delay, or a $15,000 surprise behind the drywall hits a lot harder at 80% than at 70%.</p>

<h2>The two numbers that make or break it</h2>
<p>The 70% rule is only as good as your inputs. Get these two wrong and the whole thing falls apart:</p>
<ul>
  <li><b>ARV:</b> Pull real, recent comparable sales — not Zillow's estimate, not what the seller "thinks." Sold, similar, nearby, recent.</li>
  <li><b>Repair costs:</b> Walk the property with a contractor and pad your estimate. Rehabs almost always run over, not under.</li>
</ul>
<p>The rule doesn't guarantee a profit — it just keeps you from starting underwater. Run every potential flip through the <a href="#flip" data-goto="flip">fix &amp; flip calculator</a>, be honest about ARV and repairs, and walk away from the deals that don't pencil. The best flip is often the one you didn't buy.</p>
`
  },
  {
    slug: 'brrrr-method-step-by-step',
    calc: 'brrrr',
    title: 'The BRRRR Method: A Step-by-Step Guide',
    dek: 'Buy, Rehab, Rent, Refinance, Repeat — how to recycle the same down payment into a whole portfolio, and where it goes wrong.',
    date: '2026-07-28',
    read: '8 min read',
    tag: 'Strategy',
    body: `
<p class="lead">BRRRR is the strategy that lets you build a rental portfolio without needing a fresh down payment for every property. Done right, you buy one distressed house, fix it, rent it, refinance most of your cash back out, and use that same money to do it again. Here's how the cycle actually works — and where it bites people.</p>

<h2>What BRRRR stands for</h2>
<p>Buy, Rehab, Rent, Refinance, Repeat (<a href="https://www.xrei.co/blog/brrrr-method-complete-guide" target="_blank" rel="noopener">xREI</a>). The whole point is capital recycling: instead of leaving $50,000 trapped in one property, you pull it back out and redeploy it. Run your own numbers alongside this guide with the <a href="#brrrr" data-goto="brrrr">BRRRR calculator</a>.</p>

<h2>Step 1 — Buy (below market)</h2>
<p>Everything hinges on buying at a discount. Your target is generally <b>65%–75% of ARV minus rehab costs</b> — and in 2026's higher-rate environment, smart investors are leaning toward 65% for a bigger safety margin (<a href="https://www.ownluxuryhomes.com/markets/national/investment/brrrr-strategy-real-estate-guide" target="_blank" rel="noopener">OwnLuxuryHomes</a>). Look for foreclosures, estate/probate sales, tired landlords, and MLS listings that have sat 60+ days. This is the same discipline as the <a href="#flip" data-goto="flip">70% rule for flips</a> — you make your money when you buy.</p>

<h2>Step 2 — Rehab (force equity)</h2>
<p>The goal is to bring the property up to your neighborhood's rental standard — not to build a showpiece. Focus on high-ROI work: cosmetic kitchen and bath updates, flooring, fresh paint, lighting, curb appeal, and any deferred maintenance (roof, HVAC, plumbing) that a lender or appraiser will flag (<a href="https://www.xrei.co/blog/brrrr-method-complete-guide" target="_blank" rel="noopener">xREI</a>). You're forcing equity, not chasing HGTV.</p>

<h2>Step 3 — Rent (stabilize)</h2>
<p>Most lenders won't do a cash-out refinance until the property is leased, so get a qualified tenant in quickly. Screen hard — credit, income, and rental history — and price against comps within a half-mile. A stabilized, leased property is what unlocks the refinance.</p>

<h2>Step 4 — Refinance (get your cash back)</h2>
<p>This is the magic step. Once the property appraises at its new, higher value, you do a cash-out refinance — typically at 70%–75% LTV — and pull your capital back out. Here's the classic example: ARV of $200,000, bought and rehabbed all-in for $130,000, refinanced at 75% LTV = $150,000. You pull out $20,000 <em>more</em> than you invested, and you still own a cash-flowing rental (<a href="https://www.investorverdict.com/blog/brrrr-method-guide" target="_blank" rel="noopener">Investor Verdict</a>).</p>
<p>Two things to plan for:</p>
<ul>
  <li><b>Seasoning period:</b> Most lenders make you wait 3–12 months (commonly 6 months) before they'll refinance based on the new appraised value, not your purchase price (<a href="https://www.amerisave.com/learn/the-complete-brrrr-method-guide-for-build-your-rental-portfolio-stepbystep" target="_blank" rel="noopener">Amerisave</a>). Check the <a href="#seasoning" data-goto="seasoning">BRRRR seasoning calculator</a> to time it.</li>
  <li><b>The DSCR test:</b> The refinance only works if the rent covers the new loan. Lenders want gross rent ÷ (principal + interest + taxes + insurance) at roughly 1.0–1.25x. At 7%–8% rates, marginal deals fail this test (<a href="https://www.ownluxuryhomes.com/markets/national/investment/brrrr-strategy-real-estate-guide" target="_blank" rel="noopener">OwnLuxuryHomes</a>). Run it on the <a href="#dscr" data-goto="dscr">DSCR loan calculator</a>.</li>
</ul>

<h2>Step 5 — Repeat</h2>
<p>Take the capital you pulled out and go do it again. A full BRRRR cycle usually runs 12–18 months start to finish (<a href="https://www.ownluxuryhomes.com/markets/national/investment/brrrr-strategy-real-estate-guide" target="_blank" rel="noopener">OwnLuxuryHomes</a>). Rinse and repeat, and the same dollars build a portfolio.</p>

<h2>Where BRRRR goes wrong</h2>
<p>The strategy is powerful but unforgiving. The three killers:</p>
<ul>
  <li><b>A low appraisal.</b> If the property doesn't appraise where you expected, you can't pull all your cash out — and you're stuck with money trapped in the deal.</li>
  <li><b>The DSCR fails.</b> At today's rates, if the rent doesn't cover the refinanced payment, the deal doesn't work. When DSCR fails or cash flow is marginal, flipping is often the better play (<a href="https://www.ownluxuryhomes.com/markets/national/investment/brrrr-strategy-real-estate-guide" target="_blank" rel="noopener">OwnLuxuryHomes</a>).</li>
  <li><b>Rehab overruns.</b> Every dollar over budget is a dollar you may never get back in the refinance. Pad your estimates.</li>
</ul>
<p>BRRRR isn't passive and it isn't a get-rich-quick scheme — it's a disciplined system that rewards buying right and running the numbers before you commit. Model your next deal end-to-end with the <a href="#brrrr" data-goto="brrrr">BRRRR calculator</a> before you make an offer.</p>
`
  }
];
