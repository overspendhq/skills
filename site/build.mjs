// Builds public/index.html and public/logos.html from the lists below.
// No dependencies: run `node build.mjs`.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const REPO = 'https://github.com/hthillman/overspend';
const INSTALL = 'npx skills add hthillman/overspend';

// [display name, icon file in src/icons or null]
const PROVIDERS = [
  ['Hosting', [
    ['Vercel', 'vercel'], ['Fly.io', 'flydotio'], ['Cloudflare', 'cloudflare'],
    ['Railway', 'railway'], ['Render', 'render'], ['Netlify', 'netlify'],
  ]],
  ['Databases and search', [
    ['Supabase', 'supabase'], ['Neon', 'neon'], ['PlanetScale', 'planetscale'],
    ['Turso', 'turso'], ['Convex', 'convex'], ['MongoDB Atlas', 'mongodb'],
    ['Firebase', 'firebase'], ['Upstash', 'upstash'], ['Pinecone', null],
    ['Algolia', 'algolia'],
  ]],
  ['Models and GPUs', [
    ['Anthropic', 'anthropic'], ['OpenAI', null], ['OpenRouter', 'openrouter'],
    ['Gemini', 'googlegemini'], ['AWS Bedrock', null], ['Together', null],
    ['Fireworks', null], ['xAI', 'x'], ['Replicate', 'replicate'], ['fal', null],
    ['Modal', 'modal'], ['RunPod', null], ['ElevenLabs', 'elevenlabs'],
    ['GPU marketplaces', null],
  ]],
  ['Auth', [['Clerk', 'clerk'], ['Auth0', 'auth0'], ['WorkOS', null]]],
  ['Email, SMS, messaging', [
    ['Resend', 'resend'], ['Loops', 'loops'], ['Postmark', null],
    ['SendGrid', null], ['Customer.io', null], ['Twilio', null],
    ['Intercom', 'intercom'],
  ]],
  ['Analytics and flags', [
    ['PostHog', 'posthog'], ['Mixpanel', 'mixpanel'], ['Amplitude', null],
    ['Segment', null], ['Statsig', null], ['LaunchDarkly', null],
  ]],
  ['Errors, logs, traces', [
    ['Sentry', 'sentry'], ['Datadog', 'datadog'], ['Axiom', null],
    ['Better Stack', 'betterstack'], ['Grafana Cloud', 'grafana'],
    ['Honeycomb', null],
  ]],
  ['Jobs, CI, agent infrastructure', [
    ['Inngest', null], ['Trigger.dev', null], ['GitHub Actions', 'githubactions'],
    ['Depot', null], ['Browserbase', null], ['E2B', null], ['Firecrawl', null],
  ]],
  ['Media', [['Mux', null], ['Cloudinary', 'cloudinary'], ['UploadThing', null]]],
  ['Payments', [['Stripe', 'stripe']]],
  ['Team tools', [
    ['GitHub Copilot', 'githubcopilot'], ['Claude', 'claude'], ['ChatGPT', null],
    ['Linear', 'linear'], ['Figma', 'figma'], ['Slack', null], ['Notion', 'notion'],
  ]],
];

const COUNT = PROVIDERS.reduce((n, [, list]) => n + list.length, 0);

function icon(slug) {
  if (!slug) return '<span class="dot" aria-hidden="true"></span>';
  const file = join(here, 'src/icons', slug + '.svg');
  if (!existsSync(file)) return '<span class="dot" aria-hidden="true"></span>';
  const d = readFileSync(file, 'utf8').match(/<path d="([^"]+)"/);
  return d
    ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d[1]}"/></svg>`
    : '<span class="dot" aria-hidden="true"></span>';
}

const wall = PROVIDERS.map(([group, list]) => `
      <div class="group">
        <h3>${group}</h3>
        <ul>${list.map(([name, slug]) => `<li>${icon(slug)}<span>${name}</span></li>`).join('')}</ul>
      </div>`).join('');

// ---- Logos. Four options; the header shows one. ?logo=a|b|c|d previews. ----
const PEN = `<svg class="pen" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path d="M2 12 C 22 5, 38 15, 58 8 S 88 9, 98 6" /></svg>`;
const LOGOS = {
  a: { name: 'Strike', note: 'The word, with “over” crossed out in red pen.',
    html: `<span class="lg lg-a"><span class="x">over${PEN}</span>spend</span>` },
  b: { name: 'Receipt', note: 'A torn receipt with one line struck. Monospace wordmark.',
    html: `<span class="lg lg-b"><svg viewBox="0 0 28 34" aria-hidden="true"><path class="paper" d="M2 1h24v27l-4 4-4-4-4 4-4-4-4 4-4-4z"/><path class="ln" d="M7 8h14M7 20h9"/><path class="cut" d="M6 14h16"/></svg>overspend</span>` },
  c: { name: 'Slice', note: 'The “o” is a coin with the wasted slice pulled out.',
    html: `<span class="lg lg-c"><svg viewBox="0 0 34 34" aria-hidden="true"><path class="coin" d="M17 17 L17 3 A14 14 0 1 0 31 17 Z"/><path class="slice" d="M20 14 L20 1.5 A12.5 12.5 0 0 1 32.5 14 Z"/></svg>verspend</span>` },
  d: { name: 'Minus', note: 'A red minus badge and a wide, quiet wordmark.',
    html: `<span class="lg lg-d"><span class="badge" aria-hidden="true"></span>OVERSPEND</span>` },
};
const DEFAULT_LOGO = 'a';

const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">`;

const FAVICON = `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#141412"/><circle cx="16" cy="16" r="7.5" fill="none" stroke="#F3EFE6" stroke-width="4"/><path d="M5 20 L27 11" stroke="#E5371B" stroke-width="4" stroke-linecap="round"/></svg>')}">`;

const BASE_CSS = `
:root{--paper:#F3EFE6;--card:#FBF9F4;--ink:#141412;--muted:#6B675E;--line:#D9D3C5;--pen:#E5371B;--keep:#0E7A4B;
--display:"Bricolage Grotesque",system-ui,sans-serif;--body:"Instrument Sans",system-ui,sans-serif;--mono:"JetBrains Mono",ui-monospace,monospace}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--body);font-size:17px;line-height:1.55;-webkit-font-smoothing:antialiased}
a{color:inherit}
.wrap{max-width:1160px;margin:0 auto;padding:0 28px}
/* logos */
.lg{display:inline-flex;align-items:center;font-family:var(--display);font-weight:800;font-size:1.6em;letter-spacing:-.04em;line-height:1;color:inherit;white-space:nowrap}
.lg-a .x{position:relative;display:inline-block}
.lg-a .pen{position:absolute;left:-6%;top:28%;width:112%;height:60%;overflow:visible}
.pen path{fill:none;stroke:var(--pen);stroke-width:3.2;stroke-linecap:round;vector-effect:non-scaling-stroke}
.lg-b{font-family:var(--mono);font-weight:700;letter-spacing:-.05em;font-size:1.35em;gap:.4em}
.lg-b svg{height:1.25em;width:auto}.lg-b .paper{fill:none;stroke:currentColor;stroke-width:2.4;stroke-linejoin:round}
.lg-b .ln{stroke:currentColor;stroke-width:2.4;stroke-linecap:round;fill:none}.lg-b .cut{stroke:var(--pen);stroke-width:3;stroke-linecap:round;fill:none}
.lg-c svg{height:.82em;width:auto;margin-right:.02em;transform:translateY(.06em)}.lg-c .coin{fill:currentColor}.lg-c .slice{fill:var(--pen)}
.lg-d{font-weight:600;letter-spacing:.18em;font-size:.82em;gap:.7em}
.lg-d .badge{width:1.7em;height:1.7em;border-radius:.4em;background:var(--pen);position:relative;flex:none}
.lg-d .badge::after{content:"";position:absolute;left:24%;right:24%;top:calc(50% - .11em);height:.22em;border-radius:1em;background:#fff}
`;

const PAGE_CSS = `
header.top{display:flex;align-items:center;justify-content:space-between;padding:22px 0}
header.top nav{display:flex;gap:26px;align-items:center;font-size:15px}
header.top nav a{text-decoration:none;color:var(--muted)}header.top nav a:hover{color:var(--ink)}
.btn{display:inline-flex;align-items:center;gap:.5em;font:600 15px var(--body);padding:.7em 1.1em;border-radius:10px;border:1.5px solid var(--ink);background:var(--ink);color:var(--paper);text-decoration:none;cursor:pointer}
.btn.ghost{background:transparent;color:var(--ink)}.btn:hover{transform:translateY(-1px)}.btn:active{transform:none}
header.top nav a.btn{color:var(--paper)}
.hero{display:grid;grid-template-columns:1.08fr .92fr;gap:56px;align-items:center;padding:44px 0 84px}
.hero>*,.wait>*,.two>*,.wall>*,.layers>*,.steps>*{min-width:0}
.kicker{font:500 13px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted);display:flex;gap:.7em;align-items:center}
section .kicker{margin-bottom:16px}
.kicker i{width:8px;height:8px;border-radius:50%;background:var(--pen);display:inline-block}
h1{font-family:var(--display);font-weight:800;font-size:clamp(46px,6.6vw,92px);line-height:.94;letter-spacing:-.045em;margin:.28em 0 .32em}
h1 .x{position:relative;white-space:nowrap}h1 .x .pen{position:absolute;left:-3%;top:34%;width:106%;height:46%;overflow:visible}
h1 .x .pen path{stroke-width:7;stroke-dasharray:1;stroke-dashoffset:1;animation:draw .7s .5s cubic-bezier(.6,0,.2,1) forwards}
@keyframes draw{to{stroke-dashoffset:0}}
.lede{font-size:20px;max-width:33em;color:#2c2b27;margin:0 0 30px}
.install{display:flex;align-items:stretch;background:var(--ink);color:var(--paper);border-radius:14px;max-width:560px;overflow:hidden;box-shadow:0 1px 0 #000,0 18px 40px -22px rgba(20,20,18,.55)}
.install code{flex:1;font:500 16px var(--mono);padding:18px 20px;white-space:nowrap;overflow-x:auto}
.install code b{color:#8e897c;font-weight:400;user-select:none}
.install button{font:600 14px var(--body);border:0;border-left:1px solid #33322d;background:#22211d;color:var(--paper);padding:0 20px;cursor:pointer;min-width:92px}
.install button:hover{background:var(--pen)}
.under{display:flex;gap:22px;flex-wrap:wrap;margin-top:16px;font-size:15px;color:var(--muted)}
.under a{color:var(--ink);text-underline-offset:3px}
/* receipt */
.receipt{justify-self:end;width:min(430px,100%);background:#fffdf8;font-family:var(--mono);font-size:13.5px;line-height:1.35;padding:26px 24px 34px;transform:rotate(1.6deg);
box-shadow:0 1px 0 var(--line),0 30px 60px -30px rgba(20,20,18,.45);
--z:10px;clip-path:polygon(0 0,100% 0,100% calc(100% - var(--z)),96% 100%,92% calc(100% - var(--z)),88% 100%,84% calc(100% - var(--z)),80% 100%,76% calc(100% - var(--z)),72% 100%,68% calc(100% - var(--z)),64% 100%,60% calc(100% - var(--z)),56% 100%,52% calc(100% - var(--z)),48% 100%,44% calc(100% - var(--z)),40% 100%,36% calc(100% - var(--z)),32% 100%,28% calc(100% - var(--z)),24% 100%,20% calc(100% - var(--z)),16% 100%,12% calc(100% - var(--z)),8% 100%,4% calc(100% - var(--z)),0 100%)}
.receipt .hd{text-align:center;border-bottom:1.5px dashed var(--line);padding-bottom:12px;margin-bottom:12px}
.receipt .hd b{display:block;font-size:15px;letter-spacing:.14em}.receipt .hd span{color:var(--muted);font-size:12px}
.row{display:grid;grid-template-columns:1fr auto;gap:2px 14px;padding:7px 0;position:relative}
.row .amt{text-align:right;font-variant-numeric:tabular-nums}
.row .why{grid-column:1/-1;font-size:12px;color:var(--pen);opacity:0;transform:translateY(-3px);transition:.35s}
.row.keep .why{color:var(--keep)}
.row .t{position:relative;justify-self:start}.row .t::after,.row .amt::after{content:"";position:absolute;left:-3px;right:-3px;top:52%;height:2px;background:var(--pen);transform:scaleX(0);transform-origin:left;transition:transform .45s cubic-bezier(.6,0,.2,1)}
.row .amt{position:relative}
.row.on .why{opacity:1;transform:none}.row.on.cut .t::after,.row.on.cut .amt::after{transform:scaleX(1)}
.row .stamp{position:absolute;right:54px;top:2px;font:700 10.5px var(--mono);letter-spacing:.12em;color:var(--keep);border:1.5px solid var(--keep);padding:1px 6px;border-radius:3px;transform:rotate(-7deg) scale(1.4);opacity:0;transition:.3s}
.row.on .stamp{opacity:1;transform:rotate(-7deg) scale(1)}
.tot{border-top:1.5px dashed var(--line);margin-top:10px;padding-top:12px;display:grid;grid-template-columns:1fr auto;gap:4px 14px;font-weight:700}
.tot .was{color:var(--muted);font-weight:400}.tot .now{font-size:19px}.tot .save{color:var(--pen)}
.receipt .ft{margin-top:14px;text-align:center;color:var(--muted);font-size:11.5px}
/* sections */
section{padding:84px 0;border-top:1px solid var(--line)}
h2{font-family:var(--display);font-weight:800;font-size:clamp(34px,4.2vw,56px);letter-spacing:-.04em;line-height:1;margin:0 0 .4em;max-width:16em}
.sub{font-size:19px;color:#2c2b27;max-width:40em;margin:0 0 44px}
.layers{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:1.5px solid var(--ink);border-radius:16px;overflow:hidden;background:var(--card)}
.layers>div{padding:28px 26px 30px;border-right:1.5px solid var(--ink)}.layers>div:last-child{border-right:0}
.layers .n{font:500 12px var(--mono);letter-spacing:.1em;color:var(--muted)}
.layers h3{font-family:var(--display);font-size:30px;letter-spacing:-.03em;margin:.2em 0 .3em}
.layers p{margin:0 0 16px;color:#2c2b27;font-size:16px}
.layers pre{margin:0;font:400 12.5px/1.5 var(--mono);background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:12px;white-space:pre-wrap}
.layers pre mark{background:none;color:var(--pen);font-weight:700}
.join{margin-top:18px;font:500 15px var(--mono);display:flex;gap:10px;align-items:flex-start}.join i{color:var(--pen);font-style:normal}
.wall{display:grid;grid-template-columns:repeat(2,1fr);gap:30px 56px}
.group h3{font:500 12px var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin:0 0 12px}
.group ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}
.group li{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--line);background:var(--card);border-radius:999px;padding:7px 13px 7px 11px;font-size:14.5px;font-weight:500}
.group li svg{width:16px;height:16px;fill:var(--ink);flex:none}.group li .dot{width:7px;height:7px;border-radius:50%;background:var(--ink);margin:0 4px;flex:none}
.note{margin-top:34px;font-size:14.5px;color:var(--muted);max-width:52em}
.two{display:grid;grid-template-columns:1fr 1fr;gap:28px}
.finding{background:var(--card);border:1.5px solid var(--ink);border-radius:16px;padding:26px;font-size:15.5px}
.finding .tag{font:500 12px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--pen)}
.finding.kept .tag{color:var(--keep)}
.finding h3{font-family:var(--display);font-size:25px;letter-spacing:-.03em;line-height:1.1;margin:.35em 0 .7em}
.finding dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:9px 16px}
.finding dt{font:500 12.5px var(--mono);color:var(--muted);padding-top:2px}.finding dd{margin:0}
.rules{display:grid;grid-template-columns:repeat(4,1fr);gap:22px;margin-top:8px}
.rules div{border-top:3px solid var(--ink);padding-top:14px}.rules b{font-family:var(--display);font-size:21px;letter-spacing:-.02em;display:block;margin-bottom:4px}
.rules p{margin:0;font-size:15px;color:#2c2b27}
.dark{background:var(--ink);color:var(--paper);border-top:0}
.dark .sub{color:#c9c4b6}.dark .kicker{color:#9a9588}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;counter-reset:s}
.steps li{list-style:none;background:#1e1d1a;border:1px solid #33322d;border-radius:14px;padding:22px;counter-increment:s}
.steps li::before{content:"0" counter(s);font:500 12px var(--mono);color:var(--pen);letter-spacing:.1em}
.steps h3{font-family:var(--display);font-size:22px;letter-spacing:-.02em;margin:.4em 0 .5em}
.steps code{display:block;font:500 13.5px var(--mono);background:#0d0d0c;border-radius:8px;padding:11px 12px;overflow-x:auto;white-space:nowrap;color:#f3efe6}
.steps p{margin:.7em 0 0;font-size:14.5px;color:#c9c4b6}
ol.steps{padding:0;margin:0}
.wait{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:start}
.wait ul{padding:0;margin:0;list-style:none}.wait li{padding:13px 0;border-bottom:1px solid var(--line);display:flex;gap:12px}
.wait li i{font:500 13px var(--mono);color:var(--pen);font-style:normal;padding-top:3px}
form.wl{background:var(--card);border:1.5px solid var(--ink);border-radius:16px;padding:28px}
form.wl label{display:block;font:500 12.5px var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin:0 0 7px}
form.wl input,form.wl select{width:100%;font:500 17px var(--body);padding:13px 14px;border:1.5px solid var(--ink);border-radius:10px;background:#fff;color:var(--ink);margin-bottom:16px}
form.wl input:focus,form.wl select:focus,.btn:focus-visible,.install button:focus-visible{outline:3px solid var(--pen);outline-offset:2px}
form.wl .btn{width:100%;justify-content:center;font-size:17px;padding:.85em}
form.wl .hp{position:absolute;left:-9999px}
form.wl .msg{min-height:1.4em;margin:12px 0 0;font-size:15px}form.wl .msg.ok{color:var(--keep)}form.wl .msg.err{color:var(--pen)}
form.wl small{display:block;margin-top:10px;color:var(--muted);font-size:13.5px}
footer{border-top:1px solid var(--line);padding:34px 0 60px;font-size:14px;color:var(--muted);display:flex;justify-content:space-between;gap:30px;flex-wrap:wrap}
footer p{margin:0;max-width:46em}
@media (max-width:900px){.kicker{font-size:11.5px;flex-wrap:wrap}.install code{font-size:14px;padding:16px}.install button{min-width:74px;padding:0 14px}.receipt{font-size:12.5px;padding:22px 18px 32px}.row .stamp{right:46px}.hero,.wait,.two{grid-template-columns:1fr}.receipt{justify-self:center;transform:rotate(.8deg)}.layers,.steps{grid-template-columns:1fr}.layers>div{border-right:0;border-bottom:1.5px solid var(--ink)}.layers>div:last-child{border-bottom:0}.wall{grid-template-columns:1fr}.rules{grid-template-columns:1fr 1fr}header.top nav a:not(.btn){display:none}section{padding:60px 0}.hero{padding-bottom:60px}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}h1 .x .pen path{stroke-dashoffset:0}}
`;

const ROWS = [
  ['Hosting · 9 seats', '180', 'cut', '6 never deploy. Free viewer role. −$120'],
  ['Hosting · preview domain', '100', 'keep', 'Auth allowlist trusts it. Stays.'],
  ['GPU fleet · 11 pods', '4,320', 'cut', 'Peak use is 6, p95 is 3. −$2,300'],
  ['Database · 3 projects', '85', 'cut', '2 untouched since March. −$50'],
  ['Error tracking · traces', '312', 'cut', 'Sample rate 1.0 in prod. −$250'],
  ['Analytics · events', '1,080', 'cut', 'Server events need no profile. −$700'],
  ['Email · 48k contacts', '450', 'cut', '31k never opened one. −$250'],
];

const receipt = `
      <aside class="receipt" aria-label="Example audit">
        <div class="hd"><b>OVERSPEND</b><span>example audit · illustrative figures</span></div>
        ${ROWS.map(([t, amt, kind, why]) => `<div class="row ${kind}"><span class="t">${t}</span><span class="amt">$${amt}</span>${kind === 'keep' ? '<span class="stamp">KEPT</span>' : ''}<span class="why">${why}</span></div>`).join('\n        ')}
        <div class="tot"><span class="was">Monthly, before</span><span class="was">$6,527</span><span class="save">Found</span><span class="save">−$3,670</span><span>Monthly, after</span><span class="now">$2,857</span></div>
        <div class="ft">7 lines read · 6 cut · 1 kept on purpose</div>
      </aside>`;

const head = (title, desc, css) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">
${FAVICON}
${FONTS}
<style>${BASE_CSS}${css}</style></head>`;

const logoTemplates = Object.entries(LOGOS).map(([k, l]) => `<template id="logo-${k}">${l.html}</template>`).join('');

const index = `${head(
  'overspend: find what your engineering stack is wasting',
  `An open agent skill that audits your engineering spend across ${COUNT} providers. It reads the bill, the live config and your code together, and tells you what to cut and what each cut costs you.`,
  PAGE_CSS
)}
<body>
<div class="wrap">
  <header class="top">
    <a href="/" id="logo" aria-label="overspend" style="text-decoration:none">${LOGOS[DEFAULT_LOGO].html}</a>
    <nav><a href="#providers">Providers</a><a href="#how">How it works</a><a href="#monitoring">Monitoring</a><a href="${REPO}">GitHub</a><a class="btn" href="#install">Install</a></nav>
  </header>

  <main>
  <div class="hero">
    <div>
      <div class="kicker"><i></i>Open agent skill · MIT · read-only</div>
      <h1>Stop paying for what you <span class="x">don’t use.${PEN}</span></h1>
      <p class="lede">overspend audits your engineering spend. It reads the bill, the live config and your code together, then tells you what to cut, what to keep, and what each cut costs you.</p>
      <div class="install" id="install-top">
        <code><b>$ </b>${INSTALL}</code><button type="button" data-copy="${INSTALL}">Copy</button>
      </div>
      <div class="under"><span>Then ask your agent: <b style="color:var(--ink)">“audit our costs”</b></span><a href="#monitoring">Get monthly monitoring →</a></div>
    </div>
${receipt}
  </div>
  </main>
</div>

<section id="how"><div class="wrap">
  <h2>The expensive mistakes sit between the bill and the code.</h2>
  <p class="sub">Billing dashboards read one layer. An agent with your repo and your CLIs can read all three, and tell you which line of code is behind a charge.</p>
  <div class="layers">
    <div><span class="n">LAYER 1</span><h3>Bill</h3><p>What you were charged, per vendor, per line.</p><pre>GPU compute      <mark>$4,320</mark>
11 pods × 720 h</pre></div>
    <div><span class="n">LAYER 2</span><h3>Config</h3><p>What is provisioned and switched on right now.</p><pre>fleet_size: 11
autoscale:  <mark>off</mark>
min_pods:   <mark>11</mark></pre></div>
    <div><span class="n">LAYER 3</span><h3>Code</h3><p>Why it is set that way, and what depends on it.</p><pre>// worker.ts:41
const IDLE_MS = <mark>600_000</mark>
// job takes ~4 s</pre></div>
  </div>
  <p class="join"><i>→</i><span>Finding: a worker holds a GPU for ten minutes after a four-second job. One constant, most of the fleet.</span></p>
</div></section>

<section id="providers"><div class="wrap">
  <h2>${COUNT} providers. The stack your agent would pick.</h2>
  <p class="sub">A playbook for each: what the vendor bills on, what inflates it, and what looks like waste but is not. Anything not listed gets the general checklist.</p>
  <div class="wall">${wall}
  </div>
  <p class="note">Four playbooks have been run against real accounts. The rest were built from each vendor’s current pricing page and are marked that way in the repo. Playbooks hold no prices: the skill reads them from your invoice or the vendor’s page on the day.</p>
</div></section>

<section><div class="wrap">
  <h2>Every cut comes with its cost.</h2>
  <p class="sub">A list of things to cancel is easy. overspend states the trade-off for each one, and tells you when a charge that looks like waste is holding something up.</p>
  <div class="two">
    <div class="finding"><span class="tag">Do now · −$50/month</span><h3>Drop concurrent builds from 3 to 1</h3>
      <dl><dt>Evidence</dt><dd>Builds overlapped for about 4 hours in 30 days. Average build: 0.9 minutes.</dd>
      <dt>Trade-off</dt><dd>Builds queue behind each other during those 4 hours.</dd>
      <dt>Reversible</dt><dd>Yes, same setting.</dd>
      <dt>Next step</dt><dd>Settings → Billing → Concurrent builds.</dd></dl></div>
    <div class="finding kept"><span class="tag">Kept on purpose · $100/month</span><h3>Custom preview domain</h3>
      <dl><dt>Looks like</dt><dd>A vanity domain for preview links. The second-largest line on the bill.</dd>
      <dt>Depends on it</dt><dd>An auth redirect allowlist trusts that domain as team-only. The free pattern can be claimed by anyone.</dd>
      <dt>To cut safely</dt><dd>Change the allowlist first.</dd></dl></div>
  </div>
  <div class="rules" style="margin-top:44px">
    <div><b>Read-only</b><p>It never changes a plan, removes a seat or cancels anything. You get the exact step to run.</p></div>
    <div><b>Runs on your machine</b><p>Your agent, your repo, your logged-in CLIs. Nothing is sent anywhere.</p></div>
    <div><b>No prices from memory</b><p>Every price comes off your invoice or the vendor’s page that day.</p></div>
    <div><b>Measured, then claimed</b><p>Each saving names its source and window, or says “unmeasured”.</p></div>
  </div>
</div></section>

<section class="dark" id="install"><div class="wrap">
  <div class="kicker"><i></i>Free and open</div>
  <h2>Three steps. About ten minutes.</h2>
  <p class="sub">Works in Claude Code and any agent that reads skills. You need the repo checked out and the vendor CLIs you already use.</p>
  <ol class="steps">
    <li><h3>Install the skill</h3><code>${INSTALL}</code><p>Or clone the repo and copy <span style="font-family:var(--mono)">skills/overspend</span> into your skills folder.</p></li>
    <li><h3>Ask for an audit</h3><code>audit our costs</code><p>It lists the vendors it found and asks once for what it cannot see.</p></li>
    <li><h3>Read the report</h3><code>overspend/REPORT.md</code><p>Do now, Decide, Project, Kept on purpose. Ranked by saving.</p></li>
  </ol>
  <p style="margin-top:30px"><a class="btn" style="background:var(--paper);color:var(--ink);border-color:var(--paper)" href="${REPO}">View on GitHub</a></p>
</div></section>

<section id="monitoring"><div class="wrap wait">
  <div>
    <div class="kicker"><i></i>In development</div>
    <h2>An audit is one day. Bills drift every month.</h2>
    <p class="sub" style="margin-bottom:22px">Monitoring re-runs the audit on a schedule and tells you what changed. Join the list for early access.</p>
    <ul>
      <li><i>01</i><span><b>What changed since last month.</b> New charges, savings that landed, findings still open.</span></li>
      <li><i>02</i><span><b>Alerts before the invoice.</b> A vendor with no ceiling set, a plan about to tip into the next tier.</span></li>
      <li><i>03</i><span><b>Benchmarks.</b> What teams your size pay for the same stack.</span></li>
    </ul>
  </div>
  <form class="wl" id="wl" novalidate>
    <label for="email">Work email</label>
    <input id="email" name="email" type="email" autocomplete="email" placeholder="you@company.com" required>
    <label for="spend">Monthly engineering spend</label>
    <select id="spend" name="spend"><option value="">Prefer not to say</option><option>Under $5k</option><option>$5k to $20k</option><option>$20k to $100k</option><option>Over $100k</option></select>
    <div class="hp" aria-hidden="true"><label for="company">Company</label><input id="company" name="company" tabindex="-1" autocomplete="off"></div>
    <button class="btn" type="submit">Join the waitlist</button>
    <p class="msg" id="wl-msg" role="status" aria-live="polite"></p>
    <small>One email when monitoring opens. Nothing else.</small>
  </form>
</div></section>

<div class="wrap"><footer>
  <p>overspend is MIT licensed. © 2026 Duer Ventures LLC. Provider names and marks belong to their owners; listing a provider means the skill has a playbook for it, not that the provider endorses it.</p>
  <p><a href="${REPO}">GitHub</a> · <a href="/logos">Logo options</a></p>
</footer></div>
${logoTemplates}
<script>
(function(){
  var k=new URLSearchParams(location.search).get('logo');
  var t=k&&document.getElementById('logo-'+k);
  if(t){var l=document.getElementById('logo');l.innerHTML='';l.appendChild(t.content.cloneNode(true));}
  document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){
    navigator.clipboard.writeText(b.getAttribute('data-copy')).then(function(){var o=b.textContent;b.textContent='Copied';setTimeout(function(){b.textContent=o},1400)});
  })});
  var rows=document.querySelectorAll('.receipt .row');
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  rows.forEach(function(r,i){if(still){r.classList.add('on')}else{setTimeout(function(){r.classList.add('on')},1300+i*520)}});
  var f=document.getElementById('wl'),m=document.getElementById('wl-msg');
  f.addEventListener('submit',function(e){e.preventDefault();
    var d={email:f.email.value,spend:f.spend.value,company:f.company.value};
    if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(d.email)){m.className='msg err';m.textContent='That email does not look right.';f.email.focus();return}
    var btn=f.querySelector('button');btn.disabled=true;m.className='msg';m.textContent='Saving…';
    fetch('/api/waitlist',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})
      .then(function(r){return r.json().then(function(j){return{s:r.ok,j:j}})})
      .then(function(x){if(x.s&&x.j.ok){m.className='msg ok';m.textContent='You are on the list.';f.reset()}else{m.className='msg err';m.textContent=(x.j&&x.j.error)||'Could not save that. Try again in a minute.'}})
      .catch(function(){m.className='msg err';m.textContent='Could not reach the server. Try again in a minute.'})
      .then(function(){btn.disabled=false});
  });
})();
</script>
</body></html>`;

const LOGO_CSS = `
.grid{display:grid;grid-template-columns:1fr 1fr;gap:22px;padding:30px 0 80px}
.opt{border:1.5px solid var(--ink);border-radius:16px;overflow:hidden;background:var(--card)}
.opt .stage{display:grid;grid-template-columns:1fr 1fr}
.opt .stage>div{display:grid;place-items:center;height:190px;font-size:26px}
.opt .stage .inv{background:var(--ink);color:var(--paper)}
.opt .meta{padding:18px 22px;border-top:1.5px solid var(--ink);display:flex;justify-content:space-between;gap:20px;align-items:center}
.opt .meta b{font-family:var(--display);font-size:22px;letter-spacing:-.02em}.opt .meta p{margin:2px 0 0;color:var(--muted);font-size:15px}
.opt .meta a{font:600 14px var(--body);white-space:nowrap}
h1{font-family:var(--display);font-weight:800;font-size:56px;letter-spacing:-.04em;margin:40px 0 6px}
@media (max-width:800px){.grid{grid-template-columns:1fr}}
`;

const logos = `${head('overspend: logo options', 'Four logo options for overspend.', LOGO_CSS)}
<body><div class="wrap">
<h1>Logo options</h1><p style="color:var(--muted);margin:0">Each shown on paper and on ink. “See it on the page” loads the landing page with that logo in the header.</p>
<div class="grid">
${Object.entries(LOGOS).map(([k, l]) => `<div class="opt"><div class="stage"><div>${l.html}</div><div class="inv">${l.html}</div></div>
<div class="meta"><div><b>${k.toUpperCase()}. ${l.name}${k === DEFAULT_LOGO ? ' (current)' : ''}</b><p>${l.note}</p></div><a href="/?logo=${k}">See it on the page →</a></div></div>`).join('\n')}
</div></div></body></html>`;

mkdirSync(join(here, 'public'), { recursive: true });
writeFileSync(join(here, 'public/index.html'), index);
writeFileSync(join(here, 'public/logos.html'), logos);
console.log(`built: ${COUNT} providers`);
