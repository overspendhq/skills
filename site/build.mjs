// Builds public/index.html and public/logos.html.
// Words come from copy.json; providers and logos from the lists below.
// No dependencies: run `node build.mjs`.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderIndex } from './render.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const REPO = 'https://github.com/overspendhq/skills';
const INSTALL = 'npx skills add overspendhq/skills';
const SITE = 'https://www.overspend.dev';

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
header.top nav a.gh{display:inline-flex;align-items:center;gap:7px;color:var(--ink);border:1px solid var(--line);border-radius:999px;padding:6px 13px 6px 10px;font-weight:500;white-space:nowrap}
header.top nav a.gh:hover{border-color:var(--ink)}
header.top nav a.gh svg{width:16px;height:16px;fill:currentColor}
header.top nav a.gh b{font-weight:500;color:var(--muted);border-left:1px solid var(--line);padding-left:8px;margin-left:2px}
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
.then{margin:16px 0 0;font-size:15px;color:var(--muted)}
.under{display:flex;gap:10px 26px;flex-wrap:wrap;margin-top:14px;font-size:15px;font-weight:500}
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
.note a{color:var(--ink);font-weight:500;text-underline-offset:3px}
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
form.wl input[hidden]{display:none}
form.wl .msg{min-height:1.4em;margin:12px 0 0;font-size:15px}form.wl .msg.ok{color:var(--keep)}form.wl .msg.err{color:var(--pen)}
form.wl small{display:block;margin-top:10px;color:var(--muted);font-size:13.5px}
footer{border-top:1px solid var(--line);padding:34px 0 60px;font-size:14px;color:var(--muted);display:flex;justify-content:space-between;gap:30px;flex-wrap:wrap}
footer p{margin:0;max-width:46em}
@media (max-width:900px){.kicker{font-size:11.5px;flex-wrap:wrap}.install code{font-size:11.5px;padding:16px 10px 16px 14px}.install button{min-width:64px;padding:0 12px}.receipt{font-size:12.5px;padding:22px 18px 32px}.row .stamp{right:46px}.hero,.wait,.two{grid-template-columns:1fr}.receipt{justify-self:center;transform:rotate(.8deg)}.layers,.steps{grid-template-columns:1fr}.layers>div{border-right:0;border-bottom:1.5px solid var(--ink)}.layers>div:last-child{border-bottom:0}.wall{grid-template-columns:1fr}.rules{grid-template-columns:1fr 1fr}header.top nav a:not(.btn){display:none}section{padding:60px 0}.hero{padding-bottom:60px}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}h1 .x .pen path{stroke-dashoffset:0}}
`;

// ---- Copy. Every word on the page comes from copy.json. ----
let C;
try {
  C = JSON.parse(readFileSync(join(here, 'copy.json'), 'utf8'));
} catch (e) {
  console.error('\ncopy.json is not valid JSON, so the site was not rebuilt.\n' + e.message +
    '\nUsually a missing comma or quote near that position.\n');
  process.exit(1);
}

const head = (title, desc, css) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<meta name="robots" content="noindex">
${FAVICON}
${FONTS}
<style>${BASE_CSS}${css}</style></head>`;


const logoTemplates = Object.entries(LOGOS).map(([k, l]) => `<template id="logo-${k}">${l.html}</template>`).join('');

// ---- Search engines and agents ----
// plain(): copy with the markup taken out, for meta tags and the Markdown page.
const plain = (s) => String(s).replaceAll('{count}', COUNT).replaceAll('{install}', INSTALL)
  .replace(/\*\*|~~/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();
const attr = (s) => plain(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const social = (path) => `<link rel="canonical" href="${SITE}${path}">
<meta property="og:url" content="${SITE}${path}"><meta property="og:site_name" content="overspend">
<meta property="og:image" content="${SITE}/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${SITE}/og.jpg">
<link rel="apple-touch-icon" href="/avatar.png">`;
const LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'overspend', description: plain(C.meta.description) },
    { '@type': 'Organization', '@id': SITE + '/#org', name: 'overspend', url: SITE + '/', logo: SITE + '/avatar.png', sameAs: ['https://github.com/overspendhq'] },
    { '@type': 'SoftwareApplication', '@id': SITE + '/#skill', name: 'overspend', url: SITE + '/',
      description: plain(C.meta.description), applicationCategory: 'DeveloperApplication', operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      license: 'https://opensource.org/licenses/MIT', downloadUrl: REPO, installUrl: REPO,
      publisher: { '@id': SITE + '/#org' } },
  ],
};
const HEAD_EXTRA = `${social('/')}
<meta name="google-site-verification" content="P4kSxyCiBExp4M6ZBGlDhlPiL-R2MbbRkXj8w55GweA">
<link rel="alternate" type="text/markdown" href="/index.md" title="This page as Markdown">
<link rel="alternate" type="text/plain" href="/llms.txt" title="Summary for language models">
<script type="application/ld+json">${JSON.stringify(LD).replace(/</g, '\\u003c')}</script>`;

// The landing page as Markdown: the same words, for agents that would rather not parse HTML.
const md = `# ${plain(C.hero.headline)}

${plain(C.hero.lede)}

- Open agent skill, MIT licensed, read-only. It never changes or cancels anything.
- Install: \`${INSTALL}\`
- Then ask your agent: "audit our costs"
- Source: ${REPO}
- Example report: ${SITE}/example

## ${plain(C.how.headline)}

${plain(C.how.sub)}

${C.how.layers.map((l) => `- **${plain(l.title)}.** ${plain(l.text)}`).join('\n')}

## ${plain(C.providers.headline)}

${plain(C.providers.sub)}

${PROVIDERS.map(([g, list]) => `- **${g}:** ${list.map(([n]) => n).join(', ')}`).join('\n')}

${plain(C.providers.note)}

Request a vendor: ${REPO}/issues/new

## ${plain(C.findings.headline)}

${plain(C.findings.sub)}

${C.findings.rules.map((r) => `- **${plain(r.title)}.** ${plain(r.text)}`).join('\n')}

## ${plain(C.install.headline)}

${plain(C.install.sub)}

${C.install.steps.map((st, i) => `${i + 1}. **${plain(st.title)}:** \`${plain(st.code)}\`. ${plain(st.text)}`).join('\n')}

## ${plain(C.alerts.headline)} (${plain(C.alerts.kicker).toLowerCase()})

${plain(C.alerts.sub)}

${C.alerts.points.map((pt) => `- **${plain(pt.title)}** ${plain(pt.text)}`).join('\n')}

Waitlist: ${SITE}/#alerts

---
${plain(C.footer.legal)}
`;

const llms = `# overspend

> ${plain(C.meta.description)}

overspend is a free, open-source agent skill (MIT). It runs inside a coding agent such as Claude Code, on the user's own machine, with the user's repo and logged-in CLIs. It is read-only: it reports what to cut and what each cut costs, and never changes a plan, seat or setting.

## Use it

- Install: \`${INSTALL}\`
- Run: ask the agent to "audit our costs"
- Output: \`overspend/REPORT.md\`, \`overspend/REPORT.html\` and \`overspend/summary.json\` in the working directory

## Pages

- [Landing page as Markdown](${SITE}/index.md): what it does, the ${COUNT} supported providers, install steps
- [Example report](${SITE}/example): a full audit of an invented team, in the format the skill writes

## Source

- [Repository](${REPO})
- [SKILL.md](https://raw.githubusercontent.com/overspendhq/skills/main/skills/overspend/SKILL.md): the workflow and rules the agent follows
- [Vendor index](https://raw.githubusercontent.com/overspendhq/skills/main/skills/overspend/playbooks/INDEX.md): every supported vendor, its playbook file, and whether the playbook has been run on a real account
- [Ways in per vendor](https://raw.githubusercontent.com/overspendhq/skills/main/skills/overspend/references/access.md): how the skill reads each vendor's bill and usage
- [Request a vendor](${REPO}/issues/new)

## Facts

- Price: free. Licence: MIT. Publisher: Duer Ventures LLC.${C.footer.contact_email ? `\n- Contact: ${C.footer.contact_email}` : ''}
- Supported providers (${COUNT}): ${PROVIDERS.flatMap(([, list]) => list.map(([n]) => n)).join(', ')}.
- Playbooks hold no prices; the skill reads prices from the user's invoice or the vendor's pricing page on the day.
- Proactive spend alerts are in development; there is a waitlist on the landing page.
`;
const today = new Date().toISOString().slice(0, 10);
const robots = `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /logos\n\nSitemap: ${SITE}/sitemap.xml\n`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', '/example'].map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`;

// Everything the template needs besides the words. The copy editor embeds this too.
// Star count, read when the site is built. Shown only once it is worth showing.
const STAR_FLOOR = 100;
let STARS = '';
try {
  const r = await fetch(REPO.replace('https://github.com/', 'https://api.github.com/repos/'), { headers: { 'User-Agent': 'overspend-site-build' }, signal: AbortSignal.timeout(4000) });
  const n = r.ok ? (await r.json()).stargazers_count : 0;
  if (n >= STAR_FLOOR) STARS = n >= 1000 ? (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k' : String(n);
} catch {}
const GH_MARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>';
export const X = { HEAD_EXTRA, STARS, GH_MARK, COUNT, INSTALL, REPO, PEN, FAVICON, FONTS, BASE_CSS, PAGE_CSS, LOGO_HTML: LOGOS[DEFAULT_LOGO].html, logoTemplates, wall, preview: false };
export { C };
const index = renderIndex(C, X);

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
writeFileSync(join(here, 'public/index.md'), md);
writeFileSync(join(here, 'public/llms.txt'), llms);
writeFileSync(join(here, 'public/robots.txt'), robots);
writeFileSync(join(here, 'public/sitemap.xml'), sitemap);
console.log(`built: ${COUNT} providers`);
