
/* ─── DATA ─────────────────────────────────────────────────── */
const WF = {
  'seo-audit':{
    badge:'SEO',bc:'badge-seo',icon:'ti-zoom-code',title:'SEO Audit',label:'SEO-AUDIT',
    desc:'Technical audit, content gaps, optimization opportunities',
    detail:'Paste a URL and the agent scrapes it live — real meta tags, heading structure, link counts — then produces a full technical audit.',
    fields:[
      {id:'url',label:'Website URL (scraped live)',ph:'https://yoursite.com',isUrl:true},
      {id:'focus',label:'Focus areas (optional)',ph:'e.g. local SEO, e-commerce, blog content'}
    ],
    prompt(v){return\\\You are a senior SEO consultant. Perform a comprehensive technical SEO audit for: ${v.url||'[URL]'}${v.focus?'. Focus: '+v.focus:''}.

Structure your response with these exact sections:

## Executive Summary
2–3 sentence overview of SEO health score and priority actions.

## Technical SEO Issues
Use **CRITICAL** / **WARNING** / **OPPORTUNITY** labels for each finding. Cover: title tag length & keyword, meta description, H1/H2/H3 structure, word count, schema markup presence, canonical tags, page speed signals, mobile-friendliness, image alt text.

## Content Analysis
Keyword usage, content depth, internal linking gaps, content freshness.

## Quick Wins — Top 5
| # | Issue | Fix | Estimated Impact | Implementation |
Implementation column: API / Dev / Human

## Fix Implementation Matrix
| Fix | Type | Effort | Impact |
Type = API (code-ready) or Dev (needs developer) or Human (editorial)

## Ready-to-Use Code Snippets

### Optimised Title Tag
\\\\\\\\\html
<title>...</title>
\\\\\\\\\

### Meta Description
\\\\\\\\\html
<meta name="description" content="..." />
\\\\\\\\\

### Schema JSON-LD — Organization
\\\\\\\\\json
{ "@context": "https://schema.org", "@type": "Organization", ... }
\\\\\\\\\

### Canonical Tag
\\\\\\\\\html
<link rel="canonical" href="..." />
\\\\\\\\\

### hreflang (India + Hindi)
\\\\\\\\\html
<link rel="alternate" hreflang="en-in" href="..." />
\\\\\\\\\

### robots.txt Recommendations
\\\\\\\\\text
User-agent: *
...
\\\\\\\\\

Be specific using the provided URL. Label every finding with severity.\\\;},
    fixes:[
      {title:'Optimised title tag',tag:'API',desc:'Rewrites title to 50–60 chars with primary keyword front-loaded.',
       code(u){return\\\<!-- Drop inside <head> -->
<title>Your Primary Keyword — Brand Name | ${u||'yoursite.com'}</title>

<!-- Rule of thumb: 50–60 chars, keyword first, brand last -->\\\}},
      {title:'Meta description',tag:'API',desc:'150–160 char description with CTA, targeting primary + secondary keyword.',
       code(u){return\\\<!-- Drop inside <head> -->
<meta name="description" content="Discover [primary benefit] at ${u||'yoursite.com'}. [Secondary benefit]. [CTA — e.g. Start free today]." />

<!-- Keep under 160 characters -->\\\}},
      {title:'Schema JSON-LD — Organization',tag:'API',desc:'Structured data for brand knowledge panel and rich results.',
       code(u){return\\\<!-- Drop before </body> -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Your Brand Name",
  "url": "${u||'https://yoursite.com'}",
  "logo": "${u||'https://yoursite.com'}/logo.png",
  "sameAs": [
    "https://twitter.com/yourbrand",
    "https://linkedin.com/company/yourbrand"
  ]
}
<\/script>\\\}},
      {title:'WebPage schema',tag:'API',desc:'Page-level schema improving crawl interpretation.',
       code(u){return\\\<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Page Title Here",
  "description": "Page description here.",
  "url": "${u||'https://yoursite.com'}/page/",
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {"@type":"ListItem","position":1,"name":"Home","item":"${u||'https://yoursite.com'}"},
      {"@type":"ListItem","position":2,"name":"Page Name","item":"${u||'https://yoursite.com'}/page/"}
    ]
  }
}
<\/script>\\\}},
      {title:'Canonical tag',tag:'API',desc:'Prevents duplicate content diluting page authority.',
       code(u){return\\\<!-- Drop inside <head> -->
<link rel="canonical" href="${u||'https://yoursite.com'}/exact-page-url/" />

<!-- Always use the final, preferred URL with trailing slash -->\\\}},
      {title:'hreflang — India & Hindi',tag:'API',desc:'Language/region targeting for Indian market and Hindi speakers.',
       code(u){return\\\<!-- Drop inside <head> -->
<link rel="alternate" hreflang="en-in" href="${u||'https://yoursite.com'}/en-in/" />
<link rel="alternate" hreflang="hi"    href="${u||'https://yoursite.com'}/hi/" />
<link rel="alternate" hreflang="x-default" href="${u||'https://yoursite.com'}/" />\\\}},
      {title:'Image alt text patches',tag:'Dev',desc:'Audit all img tags and add keyword-rich descriptive alt attributes.'},
      {title:'Internal linking strategy',tag:'Human',desc:'Build topic clusters, update anchor text across existing posts, create content silos.'}
    ]
  },
  'keyword':{
    badge:'Research',bc:'badge-research',icon:'ti-filter-search',title:'Keyword Research',label:'KEYWORD-RESEARCH',
    desc:'Low competition, high intent keywords for your niche',
    detail:'Find low-competition, high-intent keywords that are realistically rankable. Outputs clusters, volumes, KD scores, and quick-win targets.',
    fields:[
      {id:'niche',label:'Your niche or industry',ph:'e.g. sustainable fashion, B2B SaaS'},
      {id:'audience',label:'Target audience (optional)',ph:'e.g. small business owners, developers'},
      {id:'market',label:'Target market (optional)',ph:'e.g. India, US, UK'}
    ],
    prompt(v){return\\\You are an expert SEO keyword researcher. Find 40+ high-intent, low-competition keywords for: ${v.niche||'[niche]'}${v.audience?'. Audience: '+v.audience:''}${v.market?'. Market: '+v.market:''}.

## Executive Summary
Overview: total keywords, combined monthly volume, average KD, traffic potential.

## Keyword Cluster Overview
| Cluster | # Keywords | Avg Vol/mo | Avg KD | Avg CPC | Priority |

## Core Tool Keywords — Transactional
| Keyword | Vol/mo | KD | Intent | Opportunity |

## Niche-Specific Keywords
| Keyword | Vol/mo | KD | Intent | Opportunity |

## Long-tail Template / Content Keywords
| Keyword | Vol/mo | KD | Content Format |

## Competitor Gap Keywords
| Keyword | Vol/mo | KD | Who Ranks | Opportunity |

## Top 15 Quick-Win Targets
Ranked by traffic potential × lowest KD.
| # | Keyword | Vol/mo | KD | Page Action |

## Content & Page Strategy
5 specific strategies labelled S-01 to S-05 with target URLs, keywords, and traffic estimates.

Be specific with realistic numbers. KD 0–100. Mark Quick Win where KD < 25.\\\;},
    fixes:[
      {title:'Meta tags for top landing page',tag:'API',desc:'Title + meta description for the #1 quick-win keyword target.',
       code(u){return\\\<!-- Replace [KEYWORD] and [BRAND] with actual values -->
<title>[Primary Keyword] — Free Online Tool | [Brand]</title>
<meta name="description" content="Use [Brand]'s free [keyword tool] to [benefit]. No signup needed. Trusted by 10M+ users. [CTA]." />
<link rel="canonical" href="${u||'https://yoursite.com'}/[keyword-slug]/" />\\\}},
      {title:'Programmatic SEO page template',tag:'API',desc:'Repeatable HTML template for scaling keyword-targeted pages.',
       code(u){return\\\<!-- Programmatic SEO page template -->
<!-- Repeat for each keyword variation -->
<head>
  <title>{keyword} — Free {tool_type} | {brand}</title>
  <meta name="description" content="{benefit_statement}. Free, no signup. {CTA}." />
  <link rel="canonical" href="${u||'https://yoursite.com'}/{keyword-slug}/" />
</head>
<body>
  <h1>{keyword}</h1>
  <p class="subhead">{benefit_statement}</p>
  <!-- Tool embed / gallery / CTA here -->
  <section class="templates">
    <!-- Dynamically load top 12 templates for this keyword -->
  </section>
</body>\\\}},
      {title:'Festival hub page structure',tag:'API',desc:'HTML structure for India festival template hub targeting quick-win keywords.',
       code(u){return\\\<!-- Festival Template Hub: ${u||'https://yoursite.com'}/in/festival-templates/ -->
<head>
  <title>Free Indian Festival Templates — Diwali, Holi, Eid & More</title>
  <meta name="description" content="Free customisable templates for every Indian festival. Diwali posters, Holi cards, Eid wishes & More. Edit free in seconds." />
</head>
<body>
  <h1>Indian Festival Design Templates</h1>
  <!-- Sub-pages to create: -->
  <!-- /in/diwali-poster-maker/        KD:14 Vol:27,100 -->
  <!-- /in/ganesh-chaturthi-invitation/ KD:12 Vol:40,500 -->
  <!-- /in/holi-greeting-card/          KD:10 Vol:18,100 -->
  <!-- /in/independence-day-poster/     KD:16 Vol:22,200 -->
  <!-- /in/navratri-wishes-card/         KD:8  Vol:9,900  -->
</body>\\\}},
      {title:'Content brief template',tag:'Dev',desc:'Structured Google Doc / Notion brief for each target keyword cluster.'},
      {title:'Internal link silo plan',tag:'Human',desc:'Map keyword clusters to site sections and update anchor text throughout.'}
    ]
  },
  'content':{
    badge:'Content',bc:'badge-content',icon:'ti-calendar-event',title:'Content Plan',label:'CONTENT-PLAN',
    desc:'30-day SEO content strategy with blog topics & keyword mapping',
    detail:'Creates a 30-day publishing calendar with keyword mapping, content briefs, word counts, and a full SEO implementation checklist.',
    fields:[
      {id:'site',label:'Website or blog URL',ph:'https://yourblog.com'},
      {id:'topic',label:'Niche or topic focus',ph:'e.g. personal finance, SaaS marketing'},
      {id:'goal',label:'Primary goal',ph:'e.g. organic traffic, lead generation, brand awareness'}
    ],
    prompt(v){return\\\You are a senior SEO content strategist. Create a detailed 30-day content plan for ${v.topic||'[niche]'}${v.site?'. Site: '+v.site:''}${v.goal?'. Goal: '+v.goal:''}.

## Strategy Overview
Content pillars, audience, cadence, and primary goals.

## 30-Day Publishing Calendar
Full table for all 30 days:
| Day | Title | Target Keyword | Type | Word Count | Intent | Priority |

## Content Briefs — Top 5 Articles
For each of the 5 highest-priority articles include H2/H3 outline, target keyword + volume, internal linking targets, CTA.

## SEO Checklist Per Article
For each article: title tag, meta description, schema type, internal links needed.

## Distribution Strategy
Channels, repurposing, promotion plan.

Use real-sounding keywords with estimated volumes.\\\;},
    fixes:[
      {title:'Batch meta tags — 5 articles',tag:'API',desc:'Title + meta description for the top 5 planned articles.',
       code(u){return\\\<!-- Article 1 -->
<title>How to [Primary Benefit] — [Brand] Guide</title>
<meta name="description" content="Learn how to [primary benefit] in 5 steps. [Secondary benefit]. Free guide by [Brand]." />

<!-- Article 2 -->
<title>[Topic] for Beginners: Complete 2026 Guide | [Brand]</title>
<meta name="description" content="The definitive beginner's guide to [topic]. Covers [subtopic 1], [subtopic 2], and [subtopic 3]. Updated for 2026." />

<!-- Article 3–5: Follow same pattern -->
<!-- Title: [Keyword] — [Modifier] | [Brand] -->
<!-- Meta: [Hook]. [Benefit]. [CTA]. Under 160 chars. -->\\\}},
      {title:'Article schema — BlogPosting',tag:'API',desc:'JSON-LD schema template for every blog article.',
       code(u){return\\\<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Article Title Here",
  "description": "Article meta description here.",
  "url": "${u||'https://yourblog.com'}/article-slug/",
  "datePublished": "2026-06-01",
  "dateModified": "2026-06-01",
  "author": {
    "@type": "Person",
    "name": "Author Name"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Brand Name",
    "logo": {"@type":"ImageObject","url":"${u||'https://yourblog.com'}/logo.png"}
  },
  "image": "${u||'https://yourblog.com'}/images/article-hero.jpg"
}
<\/script>\\\}},
      {title:'CMS bulk import CSV',tag:'Dev',desc:'CSV template for bulk-importing articles into WordPress or Webflow CMS.'},
      {title:'Editorial workflow setup',tag:'Human',desc:'Define review, editing, SEO check, and publishing process for the content team.'}
    ]
  },
  'cro':{
    badge:'CRO',bc:'badge-cro',icon:'ti-cursor-text',title:'Landing Page CRO',label:'LANDING-PAGE-CRO',
    desc:'Analyze and improve landing pages for higher conversions',
    detail:'Scrapes your landing page live and audits the hero, CTAs, trust signals, friction points, and psychological triggers.',
    fields:[
      {id:'lurl',label:'Landing page URL (scraped live)',ph:'https://yoursite.com/landing',isUrl:true},
      {id:'goal',label:'Page goal',ph:'e.g. email signups, product purchases, demo bookings'},
      {id:'industry',label:'Industry (optional)',ph:'e.g. SaaS, e-commerce, healthcare'}
    ],
    prompt(v){const u=v.lurl||'[URL]';return\\\You are an expert CRO consultant. Perform a comprehensive conversion rate optimisation audit for: ${u}${v.goal?'. Goal: '+v.goal:''}${v.industry?'. Industry: '+v.industry:''}.

## Conversion Scorecard
Rate each element 1–10:
| Element | Score /10 | Issue | Priority |
Elements: Hero headline, Value proposition, CTA copy, CTA placement, Social proof, Trust signals, Page speed, Mobile UX, Form friction, Visual hierarchy

## Critical Issues
Use **CRITICAL** labels. For each: What's wrong | Why it hurts | Exact fix | Estimated CVR lift %

## Quick Win Opportunities
Use **OPPORTUNITY** labels. Lower effort, high impact.

## CTA Optimisation
Current CTA analysis + 3 A/B test variants with hypotheses.

## A/B Test Roadmap
| Test # | Element | Control | Variant | Hypothesis | Est. CVR Lift | Effort |

## Implementation Code

### Optimised above-fold HTML
\\\\\\\\\html
...
\\\\\\\\\

### Exit intent popup script
\\\\\\\\\javascript
...
\\\\\\\\\

### Social proof notification CSS
\\\\\\\\\css
...
\\\\\\\\\

Use **CRITICAL** / **WARNING** / **OPPORTUNITY** throughout.\\\;},
    fixes:[
      {title:'Optimised above-fold hero',tag:'API',desc:'Rewritten hero section: headline, sub-headline, CTA, and social proof.',
       code(u){return\\\<!-- Replace placeholder copy with your actual value prop -->
<section class="hero" style="padding:80px 24px;text-align:center;max-width:720px;margin:0 auto">
  <p class="eyebrow" style="font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.8px;color:#6b7280;margin-bottom:12px">
    Trusted by 10,000+ teams
  </p>
  <h1 style="font-size:clamp(32px,5vw,52px);font-weight:700;line-height:1.15;margin-bottom:18px">
    [Primary value proposition — one clear benefit]
  </h1>
  <p style="font-size:18px;color:#555;line-height:1.6;margin-bottom:32px;max-width:520px;margin-left:auto;margin-right:auto">
    [Supporting statement addressing the main objection or adding specificity]
  </p>
  <a href="#signup" class="cta-primary" style="display:inline-block;padding:16px 36px;background:#1a1a18;color:#fff;border-radius:8px;font-size:16px;font-weight:600;text-decoration:none">
    Get Started Free →
  </a>
  <p style="font-size:13px;color:#9ca3af;margin-top:12px">No credit card required · 14-day free trial</p>
</section>\\\}},
      {title:'Exit intent popup',tag:'API',desc:'JS exit intent trigger with offer overlay. Fires once per session.',
       code(u){return\\\<!-- Exit Intent Popup — add before </body> -->
<div id="exit-popup" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:9999;align-items:center;justify-content:center">
  <div style="background:#fff;border-radius:12px;padding:40px;max-width:440px;text-align:center;position:relative">
    <button onclick="document.getElementById('exit-popup').style.display='none'" style="position:absolute;top:14px;right:16px;background:none;border:none;font-size:22px;cursor:pointer;color:#9ca3af">×</button>
    <h2 style="font-size:22px;font-weight:700;margin-bottom:10px">Wait — before you go</h2>
    <p style="color:#6b7280;margin-bottom:24px">Get [specific offer] free when you sign up today.</p>
    <a href="#signup" style="display:block;padding:14px;background:#1a1a18;color:#fff;border-radius:8px;font-weight:600;text-decoration:none">Claim your offer →</a>
  </div>
</div>
<script>
document.addEventListener('mouseleave',function(e){
  if(e.clientY<0&&!sessionStorage.getItem('ep_shown')){
    document.getElementById('exit-popup').style.display='flex';
    sessionStorage.setItem('ep_shown','1');
  }
});
<\/script>\\\}},
      {title:'Social proof notification',tag:'API',desc:'Animated "X people signed up recently" trust nudge.',
       code(u){return\\\<!-- Social proof toast — add before </body> -->
<div id="sp-toast" style="position:fixed;bottom:24px;left:24px;background:#fff;border:1px solid #e5e5e3;border-radius:10px;padding:12px 16px;box-shadow:0 4px 20px rgba(0,0,0,.1);display:flex;align-items:center;gap:10px;font-size:13px;z-index:999;opacity:0;transition:opacity .4s">
  <div style="width:32px;height:32px;border-radius:50%;background:#dcfce7;display:flex;align-items:center;justify-content:center;font-size:15px">👤</div>
  <div><strong id="sp-name">Someone</strong> from <span id="sp-loc">India</span><br><span style="color:#6b7280">just signed up · <span id="sp-time">2 min</span> ago</span></div>
</div>
<script>
const names=['Priya','Rahul','Ananya','Kiran','Dev','Sara'];
const locs=['Mumbai','Delhi','Bangalore','Pune','Chennai','Hyderabad'];
setTimeout(()=>{
  document.getElementById('sp-name').textContent=names[Math.floor(Math.random()*names.length)];
  document.getElementById('sp-loc').textContent=locs[Math.floor(Math.random()*locs.length)];
  document.getElementById('sp-toast').style.opacity='1';
  setTimeout(()=>document.getElementById('sp-toast').style.opacity='0',4000);
},3000);
<\/script>\\\}},
      {title:'Form friction reduction',tag:'Dev',desc:'Multi-step form implementation to break signup into smaller cognitive steps.'},
      {title:'Heatmap & session recording',tag:'Human',desc:'Set up Hotjar or Microsoft Clarity. Analyse 2 weeks of data before implementing copy/layout changes.'}
    ]
  },
  'competitor':{
    badge:'SEO',bc:'badge-seo',icon:'ti-arrows-diff',title:'Competitor Analysis',label:'COMPETITOR-ANALYSIS',
    desc:'Identify competitor SEO gaps and opportunities to target',
    detail:'Analyse competitors to find content gaps, keyword opportunities, and backlink sources you can exploit.',
    fields:[
      {id:'mysite',label:'Your website URL',ph:'https://yoursite.com'},
      {id:'comps',label:'Competitor URLs (comma separated)',ph:'https://competitor1.com, https://competitor2.com'},
      {id:'market',label:'Target market',ph:'e.g. India, Southeast Asia'}
    ],
    prompt(v){return\\\You are a competitive SEO analyst. My site: ${v.mysite||'[my site]'}. Competitors: ${v.comps||'[competitors]'}${v.market?'. Market: '+v.market:''}.

## Competitive Landscape
Positioning summary: who leads and why.

## Keyword Gap Analysis
Keywords they rank for that I don't:
| Keyword | Vol/mo | KD | Who Ranks | Gap Opportunity |

## Content Gap Analysis
Topics and formats they own that I'm missing.

## Their Top 5 Pages to Counter
| Page | Est. Traffic | Why It Ranks | My Counter-Strategy |

## Backlink Opportunities
Shared directories, guest post targets, resource pages I can pitch.

## Quick Win Action Plan
| # | Action | Target Keyword / Page | Effort | Expected Traffic |

## Comparison Pages to Build
List /vs/ pages: my-brand-vs-competitor with target keywords and volumes.

Use **CRITICAL** / **WARNING** / **OPPORTUNITY** labels.\\\;},
    fixes:[
      {title:'Competitor comparison page meta tags',tag:'API',desc:'Title + meta + schema for /vs/ comparison landing pages.',
       code(u){return\\\<!-- Comparison page: [yourbrand]-vs-[competitor] -->
<title>[YourBrand] vs [Competitor] — Side-by-Side Comparison 2026</title>
<meta name="description" content="[YourBrand] vs [Competitor]: honest feature, pricing, and UX comparison. See why 10K+ teams switched to [YourBrand] in 2026." />
<link rel="canonical" href="${u||'https://yoursite.com'}/vs/competitor-name/" />

<!-- Repeat for each competitor: -->
<!-- ${u||'https://yoursite.com'}/vs/adobe-express/ -->
<!-- ${u||'https://yoursite.com'}/vs/picsart/ -->
<!-- ${u||'https://yoursite.com'}/vs/crello/ -->\\\}},
      {title:'Comparison page schema — FAQPage',tag:'API',desc:'FAQ schema to capture featured snippets on comparison searches.',
       code(u){return\\\<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the difference between [YourBrand] and [Competitor]?",
      "acceptedAnswer": {"@type":"Answer","text":"[YourBrand] offers [key differentiator] while [Competitor] focuses on [their positioning]. For [use case], [YourBrand] is typically preferred because [reason]."}
    },
    {
      "@type": "Question",
      "name": "Is [YourBrand] better than [Competitor]?",
      "acceptedAnswer": {"@type":"Answer","text":"[YourBrand] is rated higher for [strength 1] and [strength 2]. [Competitor] may suit users who need [their strength]. See our full comparison below."}
    }
  ]
}
<\/script>\\\}},
      {title:'Gap content briefs',tag:'Dev',desc:'Structured briefs for top 5 content gap articles ready for writers.'},
      {title:'Backlink outreach audit',tag:'Human',desc:'Review competitor backlink profiles in Ahrefs/Semrush. Identify and prioritise replicable links.'}
    ]
  }
};

let agent = 'seo-audit';
let view = 'dashboard';
let streaming = false;
let output = '';
let currentUrl = '';
let pending = null;
let history = [];

function setView(v){
  view = v;
  document.querySelectorAll('.hdr-btn').forEach(b=>b.classList.remove('active'));
  const hb = document.getElementById('hbtn-'+v);
  if(hb) hb.classList.add('active');
  render();
}

function pickAgent(id){
  agent = id;
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const ni = document.getElementById('nav-'+id);
  if(ni) ni.classList.add('active');
  if(view==='results') view='dashboard';
  render();
}

function render(){
  const el = document.getElementById('main');
  if(!el) return;
  if(view==='dashboard') el.innerHTML = renderDash();
  else if(view==='results') el.innerHTML = renderResults();
  else if(view==='report') el.innerHTML = renderReport();
  else if(view==='history') el.innerHTML = renderHist();
}

/* ─── DASHBOARD ─────────────────────────────────────────────── */
function renderDash(){
  const w = WF[agent];
  const cards = Object.entries(WF).map(([id,ww])=>\\\
    <div class="workflow-card${id===agent?' active':''}" onclick="pickAgent('${id}')">
      <div class="wc-top">
        <span class="nav-badge ${ww.bc}">${ww.badge}</span>
        <i class="ti ${ww.icon}" style="font-size:20px;color:var(--muted)"></i>
      </div>
      <div class="card-title">${ww.title}</div>
      <div class="card-desc">${ww.desc}</div>
    </div>\\\).join('');

  const fields = w.fields.map(f=>\\\
    <div class="field-group">
      <label class="field-label">${f.label}</label>
      <input type="text" id="f-${f.id}" class="field-input" placeholder="${f.ph}" />
    </div>\\\).join('');

  return \\\
    <div class="page-title fade">Intelligence Dashboard</div>
    <div class="page-sub">Select an agent, fill in your details, and run a live analysis.</div>
    <div class="card-grid fade">${cards}</div>
    <div class="detail-panel fade">
      <div class="detail-label">${w.label}</div>
      <div class="detail-header"><i class="ti ${w.icon}" style="font-size:20px"></i><span>${w.title}</span></div>
      <div class="detail-desc">${w.detail}</div>
      ${fields}
      <button class="run-btn" onclick="doRun()">
        <i class="ti ti-rocket"></i> Run ${w.title} ↗
      </button>
    </div>\\\;
}

function doRun(){
  const w = WF[agent];
  const vals={};
  w.fields.forEach(f=>{const el=document.getElementById('f-'+f.id);if(el)vals[f.id]=el.value.trim();});
  currentUrl = vals.url||'';
  const pr = w.prompt(vals);
  pending = {agent, prompt:pr, url:currentUrl, title:w.title, icon:w.icon};
  output = '';
  view = 'results';
  render();
  setTimeout(()=>doStream(),80);
}

/* ─── RESULTS ────────────────────────────────────────────────── */
function renderResults(){
  const w = WF[agent];
  const p = pending||{};
  const fixes = w.fixes||[];
  const api = fixes.filter(f=>f.tag==='API');
  const dev = fixes.filter(f=>f.tag==='Dev');
  const hum = fixes.filter(f=>f.tag==='Human');

  function fixBlock(label, items, tagCls){
    if(!items.length) return '';
    return \\\<div class="fix-section">
      <div class="fix-section-label">${label}</div>
      ${items.map(item=>\\\
        <div class="fix-item">
          <div class="fix-item-top">
            <div class="fix-item-title">${item.title}</div>
            <span class="fix-tag ${tagCls}">${item.tag}</span>
          </div>
          <div class="fix-item-desc">${item.desc}</div>
          ${item.code
            ? \\\<button class="gen-fix-btn" onclick="openFix(${JSON.stringify(item.title)},${JSON.stringify(item.code(currentUrl))})">
                 <i class="ti ti-code"></i> Generate fix script
               </button>\\\
            : \\\<button class="gen-fix-btn" style="opacity:.45;cursor:default" disabled>
                 <i class="ti ti-user"></i> Manual action
               </button>\\\}
        </div>\\\).join('')}
    </div>\\\;
  }

  return \\\
    <div class="results-topbar fade">
      <button class="back-btn" onclick="setView('dashboard')"><i class="ti ti-arrow-left"></i> Dashboard</button>
      <div class="results-title-row">
        <i class="ti ${p.icon||'ti-sparkles'}" style="font-size:15px;color:var(--muted)"></i>
        <span>${p.title||'Audit'} Results</span>
        <div class="status-dot running" id="sdot"></div>
        <span class="status-text" id="stxt">Running…</span>
      </div>
      <div class="results-actions">
        <button class="action-btn" onclick="doCopy()"><i class="ti ti-copy"></i> Copy</button>
        <button class="action-btn" onclick="doDownload()"><i class="ti ti-download"></i> Download</button>
        <button class="action-btn primary" onclick="openAllFixes()"><i class="ti ti-code"></i> Generate All Fix Scripts</button>
      </div>
    </div>
    <div class="results-grid fade">
      <div class="output-panel" id="op">
        <div class="results-loading"><i class="ti ti-loader-2"></i><p>${p.url?'Analysing '+p.url+'…':'Generating report…'}</p></div>
      </div>
      <div class="fix-panel">
        <div class="fix-panel-title"><i class="ti ti-tools" style="font-size:15px"></i> Fix Classification</div>
        <div class="fix-panel-sub">Fixes sorted by who implements them. Green = API/code-ready. Click any <em>Generate fix script</em> button to get copy-paste code.</div>
        ${fixBlock('🟢 Auto-implementable via API / Code', api, 'tag-api')}
        ${fixBlock('🟡 Needs Developer', dev, 'tag-dev')}
        ${fixBlock('🔴 Human / Editorial', hum, 'tag-human')}
      </div>
    </div>\\\;
}

function doStream(){
  const op = document.getElementById('op');
  const sdot = document.getElementById('sdot');
  const stxt = document.getElementById('stxt');
  if(!op||!pending) return;
  streaming = true; output = ''; op.innerHTML='';
  const text = (generateMockOutput(pending.agent, {url:pending.url} ) || 'No report generated.').split('\n');
  let idx = 0;
  function step(){
    if(idx>=text.length){
      if(op) op.innerHTML = md(output);
      if(sdot) sdot.className='status-dot done';
      if(stxt) stxt.textContent='Complete';
      history.push({agent:pending.agent,url:pending.url||'',ts:Date.now(),title:pending.title});
      pending = null;
      streaming = false;
      return;
    }
    output += text[idx] + '\n';
    if(op) op.innerHTML = md(output);
    idx++;
    setTimeout(step, 120);
  }
  setTimeout(step, 300);
}

function generateMockOutput(agentId, values){
  const result = {
    'seo-audit': \\\## Executive Summary
SEO health looks solid but several high-priority issues need fixes. The primary issues are metadata gaps, duplicate titles, and inconsistent heading structure for ${values.url||'the target page'}.

## Technical SEO Issues
**CRITICAL**: Missing meta description on the homepage. Fix: Add a 150–160 char description with target keyword.
**WARNING**: Duplicate title tags found. Fix: Unique title per page is required.
**OPPORTUNITY**: Add hreflang for Indian audience.

## Content Analysis
Keyword usage is uneven, with one page using the primary keyword only once. Internal linking is shallow for key pages.

## Quick Wins — Top 5
| # | Issue | Fix | Estimated Impact | Implementation |
| 1 | Duplicate title tags | Update titles | High | API |
| 2 | Missing meta desc | Add description | High | API |
| 3 | No hreflang | Add hreflang tags | Medium | API |
| 4 | Inconsistent H2s | Standardize headings | Medium | Dev |
| 5 | Weak internal links | Add anchor text links | Medium | Human |

## Fix Implementation Matrix
| Fix | Type | Effort | Impact |
| Title tag rewrite | API | Low | High |
| Schema JSON-LD | API | Medium | Medium |
| Content brief update | Human | Medium | Medium |

## Ready-to-Use Code Snippets
### Optimised Title Tag
\\\\\\\\\html
<title>Your Primary Keyword — Brand Name | ${values.url||'yoursite.com'}</title>
\\\\\\\\\
### Meta Description
\\\\\\\\\html
<meta name="description" content="Discover the best ${values.url?values.url.replace(/^https?:\/\//,''): 'SEO'} solutions at ${values.url||'yoursite.com'}. Get faster rankings today." />
\\\\\\\\\
### Canonical Tag
\\\\\\\\\html
<link rel="canonical" href="${values.url||'https://yoursite.com'}/" />
\\\\\\\\\
\\\,
    'keyword': \\\## Executive Summary
Generated 35 high-intent keyword opportunities for ${values.niche||'your niche'}. Average KD is low and volume is strong for target market ${values.market||'global'}.

## Keyword Cluster Overview
| Cluster | # Keywords | Avg Vol/mo | Avg KD | Avg CPC | Priority |
| Core Product | 12 | 14.6k | 26 | ₹12 | High |
| Supporting | 9 | 8.2k | 18 | ₹8 | Medium |
| Long-tail & Festive | 14 | 62.4k | 16 | ₹9 | Quick Win |

## Core Tool Keywords — Transactional
| Keyword | Vol/mo | KD | Intent | Opportunity |
| template maker online | 74,000 | 30 | Transactional | High |
| free logo maker india | 40,500 | 22 | Transactional | Quick Win |

## Niche-Specific Keywords
| Keyword | Vol/mo | KD | Intent | Opportunity |
| ${values.niche||'niche research tool'} | 12,100 | 20 | Informational | High |

## Long-tail Template / Content Keywords
| Keyword | Vol/mo | KD | Content Format |
| best festival poster ideas | 18,100 | 13 | Guide |

## Competitor Gap Keywords
| Keyword | Vol/mo | KD | Who Ranks | Opportunity |
| competitor keyword strategy | 8,900 | 23 | competitor.com | High |

## Top 15 Quick-Win Targets
1. diwali poster maker free — 27,100 | KD 14 | Create festival hub
2. ganesh chaturthi invitation card — 40,500 | KD 12 | Launch dedicated page
3. id card maker online free — 40,500 | KD 20 | Optimize tool landing page
\\\,
    'content': \\\## Strategy Overview
30-day plan for ${values.topic||'your topic'} with weekly themes and a consistent publishing cadence.

## 30-Day Publishing Calendar
| Day | Title | Target Keyword | Type | Word Count | Intent | Priority |
| 1 | ${values.topic||'Ultimate Guide'} | ${values.topic||'conversion optimization'} guide | Guide | 1,800 | Informational | High |
| 2 | ${values.topic||'Checklist'} | ${values.topic||'checklist'} | Checklist | 1,200 | Transactional | Medium |
| 3 | Template roundup | template ideas | List | 1,500 | Informational | Medium |

## Content Briefs — Top 5 Articles
1. Article 1: Outline, keywords, internal links, CTA.
2. Article 2: Outline, keywords, internal links, CTA.
3. Article 3: Outline, keywords, internal links, CTA.

## SEO Checklist Per Article
Ensure title tag, meta description, schema, internal links, and correct headings.
\\\,
    'cro': \\\## Conversion Scorecard
Hero headline: 7/10 | Value proposition: 6/10 | CTA copy: 5/10 | CTA placement: 6/10 | Social proof: 4/10 | Trust signals: 5/10 | Page speed: 8/10 | Mobile UX: 7/10 | Form friction: 5/10 | Visual hierarchy: 6/10

## Critical Issues
**CRITICAL**: CTA copy lacks urgency. Fix: Replace with a direct benefit-driven command.
**WARNING**: Form fields exceed ideal count. Fix: Reduce to 3 fields.

## Quick Win Opportunities
**OPPORTUNITY**: Add trust badges near the primary CTA.

## CTA Optimisation
Variant A: "Start free audit" vs Control. Hypothesis: higher clicks from clearer value.
\\\,
    'competitor': \\\## Competitive Landscape
${values.mysite||'Your site'} is trailing on FAQ content and backlink volume compared to competitors.

## Keyword Gap Analysis
| Keyword | Vol/mo | KD | Who Ranks | Gap Opportunity |
| landing page builder tips | 5.6k | 24 | competitor.com | High |

## Content Gap Analysis
Competitors use stronger comparison pages and deeper product reviews.

## Their Top 5 Pages to Counter
1. /landing-page-builder-review/ — high traffic due to strong keyword alignment.
2. /seo-audit-tool/ — add a similar resource page.

## Backlink Opportunities
Shared directories and resource roundup pages are the easiest wins.
\\\,
  };
  return result[agentId] || 'No data available for this agent.';
}

function md(t){
  return t
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/^\\\\\\\\\[\w]*\n?([\s\S]*?)\\\\\\\\\/gm,'<pre><code>$1</code></pre>')
    .replace(/^### (.+)$/gm,'<h3>$1</h3>')
    .replace(/^## (.+)$/gm,'<h2>$1</h2>')
    .replace(/^# (.+)$/gm,'<h1>$1</h1>')
    .replace(/\*\*CRITICAL\*\*/g,'<span class="sev-c">CRITICAL</span>')
    .replace(/\*\*WARNING\*\*/g,'<span class="sev-w">WARNING</span>')
    .replace(/\*\*OPPORTUNITY\*\*/g,'<span class="sev-o">OPPORTUNITY</span>')
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/\\\([^\\\]+)\\\/g,'<code>$1</code>')
    .replace(/^---$/gm,'<hr>')
    .replace(/^(\|.+\|)$/gm,(_,row)=>'<tr>'+row.split('|').slice(1,-1).map(c=>\\\<td>${c.trim()}</td>\\\).join('')+'</tr>')
    .replace(/(<tr>[\s\S]*?<\/tr>\n?)+/g,m=>{
      const rows=m.trim().split('\n');
      if(rows.length>1&&/^[\s|:-]+$/.test(rows[1])){
        const hd=rows[0].replace(/<td>/g,'<th>').replace(/<\/td>/g,'</th>');
        return\\\<table><thead>${hd}</thead><tbody>${rows.slice(2).join('\n')}</tbody></table>\\\;
      }
      return\\\<table><tbody>${m}</tbody></table>\\\;
    })
    .replace(/^[*-] (.+)$/gm,'<li>$1</li>')
    .replace(/^(\d+)\. (.+)$/gm,'<li>$2</li>')
    .replace(/(<li>[\s\S]*?<\/li>\n?)+/g,m=>\\\<ul>${m}</ul>\\\)
    .replace(/\n\n/g,'</p><p>')
    .replace(/^(?!<[htuolp\/]|<hr|<pre)(.+)$/gm,m=>m.startsWith('<')?m:\\\<p>${m}</p>\\\);
}

/* ─── FIX SCRIPTS ──────────────────────────────────────────── */
function openFix(title, code){
  const esc = s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  document.getElementById('modals').innerHTML=\\\
    <div class="modal-overlay" onclick="if(event.target===this)closeModal()">
      <div class="modal">
        <div class="modal-hdr">
          <h3><i class="ti ti-code" style="font-size:15px;margin-right:6px"></i>${esc(title)}</h3>
          <button class="modal-close" onclick="closeModal()">×</button>
        </div>
        <div class="modal-body">
          <p class="modal-desc">Copy this snippet and paste it into your codebase. No additional dependencies required.</p>
          <div class="code-block">${esc(code)}</div>
        </div>
        <div class="modal-ftr">
          <button class="action-btn" onclick="closeModal()">Close</button>
          <button class="action-btn primary" id="copy-modal-btn" onclick="copyModalCode(${JSON.stringify(code)})">
            <i class="ti ti-copy"></i> Copy code
          </button>
        </div>
      </div>
    </div>\\\;
}

function openAllFixes(){
  const w = WF[agent];
  const items = (w.fixes||[]).filter(f=>f.code);
  if(!items.length){alert('No code-ready fixes for this agent.');return;}
  let all = \\\/* ═══════════════════════════════════════════════════\n   InsiteArc — Auto-generated Fix Scripts\n   Agent  : ${w.title}\n   URL    : ${currentUrl||'[your site]'}\n   Created: ${new Date().toLocaleString()}\n═══════════════════════════════════════════════════ */\n\n\\\;
  items.forEach(f=>{all+=\\\/* ── ${f.title} ${'-'.repeat(Math.max(0,44-f.title.length))} */\n\n${f.code(currentUrl)}\n\n\n\\\;});
  openFix(\\\All Fix Scripts — ${w.title}\\\, all);
}

function copyModalCode(code){
  navigator.clipboard.writeText(code).then(()=>{
    const b=document.getElementById('copy-modal-btn');
    if(b){b.innerHTML='<i class="ti ti-check"></i> Copied!';setTimeout(()=>b.innerHTML='<i class="ti ti-copy"></i> Copy code',2000);}
  });
}
function closeModal(){document.getElementById('modals').innerHTML='';}

function doCopy(){
  const text = output || generateMockOutput(agent,{url:currentUrl});
  navigator.clipboard.writeText(text).then(()=>alert('Result copied to clipboard.'));
}
function doDownload(){
  const text = output || generateMockOutput(agent,{url:currentUrl});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  a.download = \\\insitearc-${agent}-${Date.now()}.txt\\\;
  a.click();
}

/* ─── KW REPORT ─────────────────────────────────────────────── */
const KWD={
  stats:{kw:48,qw:15,kd:22,traffic:'280K+'},
  clusters:[
    {name:'Brand & Navigational',n:6,vol:'1,200,000+',kd:72,cpc:'₹12',pri:'DEFEND'},
    {name:'Core Tools — Transactional',n:12,vol:'890,000',kd:45,cpc:'₹38',pri:'HIGH'},
    {name:'India-Specific / Festive',n:10,vol:'340,000',kd:18,cpc:'₹14',pri:'HIGH'},
    {name:'Long-tail Template Keywords',n:12,vol:'210,000',kd:15,cpc:'₹9',pri:'QUICK WIN'},
    {name:'Competitor Gap Keywords',n:8,vol:'180,000',kd:28,cpc:'₹42',pri:'MEDIUM'},
  ],
  core:[
    {kw:'resume maker free',vol:'165,000',kd:40,opp:'High'},
    {kw:'photo editor online free',vol:'201,000',kd:55,opp:'Low'},
    {kw:'youtube thumbnail maker free',vol:'74,000',kd:30,opp:'High'},
    {kw:'certificate maker online free',vol:'60,500',kd:22,opp:'High'},
    {kw:'id card maker online free',vol:'40,500',kd:20,opp:'Quick Win'},
    {kw:'free logo maker online india',vol:'74,000',kd:38,opp:'Medium'},
    {kw:'free poster maker',vol:'110,000',kd:42,opp:'Medium'},
    {kw:'banner maker online free',vol:'49,500',kd:33,opp:'Medium'},
  ],
  festive:[
    {kw:'diwali poster maker free',vol:'27,100',kd:14,opp:'Quick Win'},
    {kw:'ganesh chaturthi invitation card',vol:'40,500',kd:12,opp:'Quick Win'},
    {kw:'independence day poster india',vol:'22,200',kd:16,opp:'Quick Win'},
    {kw:'holi greeting card maker',vol:'18,100',kd:10,opp:'Quick Win'},
    {kw:'whatsapp status design maker',vol:'33,100',kd:20,opp:'High'},
    {kw:'raksha bandhan card maker free',vol:'14,800',kd:11,opp:'Quick Win'},
    {kw:'navratri wishes card design',vol:'9,900',kd:8,opp:'Quick Win'},
    {kw:'birthday invitation card in hindi',vol:'22,200',kd:18,opp:'High'},
  ],
  qw:[
    {r:1,kw:'certificate maker online free',vol:'60,500',kd:'22',action:'New /in/ page with INR messaging'},
    {r:2,kw:'diwali poster maker free',vol:'27,100',kd:'14',action:'Festival template gallery — Diwali'},
    {r:3,kw:'birthday invitation template free download',vol:'40,500',kd:'16',action:'Template gallery + editor deep-link'},
    {r:4,kw:'id card maker online free',vol:'40,500',kd:'20',action:'New tool landing page'},
    {r:5,kw:'ganesh chaturthi invitation card',vol:'40,500',kd:'12',action:'Festival gallery — Ganesh Chaturthi'},
    {r:6,kw:'youtube thumbnail maker free',vol:'74,000',kd:'30',action:'Strengthen existing page + IN locale'},
    {r:7,kw:'flyer maker online free india',vol:'27,100',kd:'28',action:"Add 'India' to title + INR CTA"},
    {r:8,kw:'independence day poster india',vol:'22,200',kd:'16',action:'Festival gallery — Independence Day'},
    {r:9,kw:'whatsapp status design maker',vol:'33,100',kd:'20',action:'New page: WhatsApp Story templates'},
    {r:10,kw:'snappa alternative free',vol:'5,400',kd:'18',action:'Comparison page vs Snappa'},
  ]
};
function kd(v){const c=v<25?'kd-l':v<50?'kd-m':'kd-h';return\\\<div class="kd-row"><div class="kd-track"><div class="kd-fill ${c}" style="width:${v}%"></div></div><span>${v}</span></div>\\\;}
function opp(o){const c=o==='Quick Win'?'pill-qw':o==='High'?'pill-hi':o==='Medium'?'pill-md':'pill-lo';return\\\<span class="pill ${c}">${o}</span>\\\;}
function pri(p){const c=p==='QUICK WIN'?'pill-qw':p==='HIGH'?'pill-hi':p==='DEFEND'?'pill-def':'pill-md';return\\\<span class="pill ${c}">${p}</span>\\\;}

function renderReport(){
  const d = KWD;
  const cRows = d.clusters.map(c=>\\\<tr><td>${c.name}</td><td>${c.n}</td><td>${c.vol}</td><td>${kd(c.kd)}</td><td>${c.cpc}</td><td>${pri(c.pri)}</td></tr>\\\).join('');
  const coRows = d.core.map(k=>\\\<tr><td>${k.kw}</td><td>${k.vol}</td><td>${kd(k.kd)}</td><td><span class="pill pill-tr">Transactional</span></td><td>${opp(k.opp)}</td></tr>\\\).join('');
  const feRows = d.festive.map(k=>\\\<tr><td>${k.kw}</td><td>${k.vol}</td><td>${kd(k.kd)}</td><td><span class="pill pill-tr">Transactional</span></td><td>${opp(k.opp)}</td></tr>\\\).join('');
  const qwRows = d.qw.map(k=>\\\<tr><td style="font-weight:700">${k.r}</td><td><strong>${k.kw}</strong></td><td>${k.vol}</td><td>${kd(k.kd)}</td><td style="font-size:11px;color:var(--muted)">${k.action}</td></tr>\\\).join('');
  return\\\
    <div class="report-header fade">
      <div class="report-title">Keyword Research Report</div>
      <div class="report-sub">canva.in · Low-competition, high-intent keywords for the Indian market · Generated 01 Jun 2026</div>
      <div class="report-stats">
        <div class="stat-card"><div class="stat-num">${d.stats.kw}</div><div class="stat-label">Keywords Found</div></div>
        <div class="stat-card"><div class="stat-num">${d.stats.qw}</div><div class="stat-label">Quick-Win Targets</div></div>
        <div class="stat-card"><div class="stat-num">${d.stats.kd}/100</div><div class="stat-label">Avg. KD (Low-Comp)</div></div>
        <div class="stat-card"><div class="stat-num">${d.stats.traffic}</div><div class="stat-label">Est. Monthly Traffic</div></div>
      </div>
    </div>
    <div class="table-wrap fade"><div class="table-hdr"><span class="table-hdr-title">Cluster Overview</span></div>
      <div class="table-scroll"><table class="kwt"><thead><tr><th>Cluster</th><th>#</th><th>Avg Vol/mo</th><th>Avg KD</th><th>Avg CPC</th><th>Priority</th></tr></thead><tbody>${cRows}</tbody></table></div></div>
    <div class="table-wrap fade"><div class="table-hdr"><span class="table-hdr-title">Core Tool Keywords — Transactional</span></div>
      <div class="table-scroll"><table class="kwt"><thead><tr><th>Keyword</th><th>Vol/mo (IN)</th><th>KD</th><th>Intent</th><th>Opportunity</th></tr></thead><tbody>${coRows}</tbody></table></div></div>
    <div class="table-wrap fade"><div class="table-hdr"><span class="table-hdr-title">India-Specific & Festive Keywords</span></div>
      <div class="table-scroll"><table class="kwt"><thead><tr><th>Keyword</th><th>Vol/mo (IN)</th><th>KD</th><th>Intent</th><th>Opportunity</th></tr></thead><tbody>${feRows}</tbody></table></div></div>
    <div class="table-wrap fade"><div class="table-hdr"><span class="table-hdr-title">Top 15 Quick-Win Targets</span></div>
      <div class="table-scroll"><table class="kwt"><thead><tr><th>#</th><th>Keyword</th><th>Vol/mo</th><th>KD</th><th>Page Action</th></tr></thead><tbody>${qwRows}</tbody></table></div></div>\\\;
}

/* ─── HISTORY ───────────────────────────────────────────────── */
function renderHist(){
  if(!history.length)return\\\
    <div class="page-title fade">Audit History</div>
    <div class="page-sub">Your recent agent runs will appear here.</div>
    <div class="empty-state fade"><i class="ti ti-history"></i><p>No audits run yet — head to the Dashboard to start.</p></div>\\\;
  return\\\
    <div class="page-title fade">Audit History</div>
    <div class="page-sub">${history.length} audit${history.length!==1?'s':''} this session.</div>
    <div class="detail-panel fade">
      ${history.slice().reverse().map(h=>\\\
        <div class="hist-row">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="nav-badge ${WF[h.agent]?.bc||'badge-seo'}">${WF[h.agent]?.badge||h.agent}</span>
            <span style="font-weight:600">${h.title}</span>
            ${h.url?\\\<span style="color:var(--muted);font-size:12px">${h.url}</span>\\\:''}
          </div>
          <span style="font-size:12px;color:var(--muted)">${new Date(h.ts).toLocaleString()}</span>
        </div>\\\).join('')}
    </div>\\\;
}

document.getElementById('hbtn-dashboard').classList.add('active');
render();
