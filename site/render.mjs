// Turns copy.json into the landing page HTML. Pure: no Node APIs, so the
// build and the in-browser copy editor run the same code.
export function renderIndex(C, X) {
  const { HEAD_EXTRA, STARS, GH_MARK, COUNT, INSTALL, REPO, PEN, FAVICON, FONTS, BASE_CSS, PAGE_CSS, LOGO_HTML, logoTemplates, wall, preview } = X;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// t(): plain text with {count}/{install} filled in. m(): the same, plus **bold** and ~~strike~~.
const t = (s) => esc(String(s).replaceAll('{count}', COUNT).replaceAll('{install}', INSTALL));
const m = (s) => t(s)
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/\[([^\]]+)\]\((\/[a-z0-9\/#-]*|https:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>')
  .replace(/~~(.+?)~~/g, `<span class="x">$1${PEN}</span>`);
const js = (s) => JSON.stringify(String(s)).replace(/</g, '\\u003c');

const R = C.receipt;
const receipt = `
      <aside class="receipt" aria-label="Example audit">
        <div class="hd"><b>${t(R.title)}</b><span>${t(R.subtitle)}</span></div>
        ${R.rows.map((r) => `<div class="row ${r.kept ? 'keep' : 'cut'}${preview ? ' on' : ''}"><span class="t">${t(r.item)}</span><span class="amt">${t(r.amount)}</span>${r.kept ? `<span class="stamp">${t(R.kept_stamp)}</span>` : ''}<span class="why">${t(r.note)}</span></div>`).join('\n        ')}
        <div class="tot"><span class="was">${t(R.before_label)}</span><span class="was">${t(R.before)}</span><span class="save">${t(R.found_label)}</span><span class="save">${t(R.found)}</span><span>${t(R.after_label)}</span><span class="now">${t(R.after)}</span></div>
        <div class="ft">${t(R.footer)}</div>
      </aside>`;

const head = (title, desc, css) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">
${HEAD_EXTRA || ''}
${FAVICON}
${FONTS}
<style>${BASE_CSS}${css}</style></head>`;


// The code samples in "How it works" are part of the design, not copy.
const SAMPLES = [
  `GPU compute      <mark>$4,320</mark>\n11 pods × 720 h`,
  `# hosting · build settings\nconcurrent_builds: <mark>3</mark>\navg_build:  0.9 min`,
  `// instrument.ts:8\ntracesSampleRate: <mark>1.0</mark>\n// every request traced`,
];
const card = (f, cls) => `<div class="finding${cls}"><span class="tag">${t(f.tag)}</span><h3>${t(f.title)}</h3>
      <dl>${f.rows.map(([k, v]) => `<dt>${t(k)}</dt><dd>${m(v)}</dd>`).join('\n      ')}</dl></div>`;
const F = C.findings, I = C.install, M = C.alerts;

const index = `${head(t(C.meta.title), t(C.meta.description), PAGE_CSS)}
<body>
<div class="wrap">
  <header class="top">
    <a href="/" id="logo" aria-label="overspend" style="text-decoration:none">${LOGO_HTML}</a>
    <nav><a href="#providers">${t(C.nav.providers)}</a><a href="#how">${t(C.nav.how)}</a><a href="#alerts">${t(C.nav.alerts)}</a><a class="gh" href="${REPO}">${GH_MARK || ''}<span>${t(C.nav.github)}</span>${STARS ? `<b>★ ${STARS}</b>` : ''}</a><a class="btn" href="#install">${t(C.nav.install)}</a></nav>
  </header>

  <main>
  <div class="hero">
    <div>
      <div class="kicker"><i></i>${t(C.hero.kicker)}</div>
      <h1>${m(C.hero.headline)}</h1>
      <p class="lede">${m(C.hero.lede)}</p>
      <div class="install" id="install-top">
        <code><b>$ </b>${INSTALL}</code><button type="button" data-copy="${INSTALL}">${t(C.hero.copy_button)}</button>
      </div>
      <p class="then">${m(C.hero.after_install)}</p>
      <div class="under"><a href="/example">${t(C.hero.example_link)}</a><a href="#alerts">${t(C.hero.alerts_link)}</a></div>
    </div>
${receipt}
  </div>
  </main>
</div>

<section id="how"><div class="wrap">
  <h2>${m(C.how.headline)}</h2>
  <p class="sub">${m(C.how.sub)}</p>
  <div class="layers">
    ${C.how.layers.map((l, i) => `<div><span class="n">${t(l.label)}</span><h3>${t(l.title)}</h3><p>${m(l.text)}</p><pre>${SAMPLES[i] || ''}</pre></div>`).join('\n    ')}
  </div>
  ${C.how.finding ? `<p class="join"><i>→</i><span>${m(C.how.finding)}</span></p>` : ''}
</div></section>

<section id="providers"><div class="wrap">
  <h2>${m(C.providers.headline)}</h2>
  <p class="sub">${m(C.providers.sub)}</p>
  <div class="wall">${wall}
  </div>
  <p class="note">${m(C.providers.request)} <a href="${REPO}/issues/new?title=Vendor%20request%3A%20&body=What%20you%20use%20it%20for%2C%20and%20roughly%20what%20it%20costs%20you%20a%20month%3A">${t(C.providers.request_link)}</a></p>
  <p class="note" style="margin-top:10px">${m(C.providers.note)}</p>
</div></section>

<section><div class="wrap">
  <h2>${m(F.headline)}</h2>
  <p class="sub">${m(F.sub)}</p>
  <div class="two">
    ${card(F.cut, '')}
    ${card(F.kept, ' kept')}
  </div>
  <div class="rules" style="margin-top:44px">
    ${F.rules.map((r) => `<div><b>${t(r.title)}</b><p>${m(r.text)}</p></div>`).join('\n    ')}
  </div>
</div></section>

<section class="dark" id="install"><div class="wrap">
  <div class="kicker"><i></i>${t(I.kicker)}</div>
  <h2>${m(I.headline)}</h2>
  <p class="sub">${m(I.sub)}</p>
  <ol class="steps">
    ${I.steps.map((s) => `<li><h3>${t(s.title)}</h3><code>${t(s.code)}</code><p>${m(s.text)}</p></li>`).join('\n    ')}
  </ol>
  <p style="margin-top:30px"><a class="btn" style="background:var(--paper);color:var(--ink);border-color:var(--paper)" href="${REPO}">${t(I.github_button)}</a></p>
</div></section>

<section id="alerts"><div class="wrap wait">
  <div>
    <div class="kicker"><i></i>${t(M.kicker)}</div>
    <h2>${m(M.headline)}</h2>
    <p class="sub" style="margin-bottom:22px">${m(M.sub)}</p>
    <ul>
      ${M.points.map((p, i) => `<li><i>0${i + 1}</i><span><b>${t(p.title)}</b> ${m(p.text)}</span></li>`).join('\n      ')}
    </ul>
  </div>
  <form class="wl" id="wl" novalidate>
    <label for="email">${t(M.email_label)}</label>
    <input id="email" name="email" type="email" autocomplete="email" placeholder="${t(M.email_placeholder)}" required>
    <label for="want">${t(M.want_label)}</label>
    <select id="want" name="want">${M.want_options.map((o) => `<option>${t(o)}</option>`).join('')}<option value="other">${t(M.want_other)}</option></select>
    <input id="want-other" name="want_other" type="text" maxlength="300" placeholder="${t(M.want_other_placeholder)}" aria-label="${t(M.want_other_placeholder)}" hidden>
    <label for="spend">${t(M.spend_label)}</label>
    <select id="spend" name="spend"><option value="">${t(M.spend_blank)}</option>${M.spend_options.map((o) => `<option>${t(o)}</option>`).join('')}</select>
    <div class="hp" aria-hidden="true"><label for="company">Company</label><input id="company" name="company" tabindex="-1" autocomplete="off"></div>
    <button class="btn" type="submit">${t(M.button)}</button>
    <p class="msg" id="wl-msg" role="status" aria-live="polite"></p>
    <small>${m(M.small)}</small>
  </form>
</div></section>

<div class="wrap"><footer>
  <p>${m(C.footer.legal)}</p>
  <p><a href="${REPO}">${t(C.footer.github)}</a> · ${C.footer.contact_email ? `${t(C.footer.contact_label)}: <a href="mailto:${t(C.footer.contact_email)}">${t(C.footer.contact_email)}</a> · ` : ''}<a href="/example">${t(C.footer.example)}</a> · <a href="/logos">${t(C.footer.logos)}</a></p>
</footer></div>
${logoTemplates}
<script>
(function(){
  var T={copied:${js(C.hero.copied)},saving:${js(M.saving)},ok:${js(M.success)},bad:${js(M.invalid)},fail:${js(M.failed)}};
  var k=new URLSearchParams(location.search).get('logo');
  var tp=k&&document.getElementById('logo-'+k);
  if(tp){var l=document.getElementById('logo');l.innerHTML='';l.appendChild(tp.content.cloneNode(true));}
  document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){
    navigator.clipboard.writeText(b.getAttribute('data-copy')).then(function(){var o=b.textContent;b.textContent=T.copied;setTimeout(function(){b.textContent=o},1400)});
  })});
  var rows=document.querySelectorAll('.receipt .row');
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  rows.forEach(function(r,i){if(still){r.classList.add('on')}else{setTimeout(function(){r.classList.add('on')},1300+i*520)}});
  var f=document.getElementById('wl'),msg=document.getElementById('wl-msg');
  f.want.addEventListener('change',function(){var o=f.want.value==='other';f.want_other.hidden=!o;if(o)f.want_other.focus()});
  f.addEventListener('submit',function(e){e.preventDefault();
    var d={email:f.email.value,want:f.want.value,want_other:f.want.value==='other'?f.want_other.value:'',spend:f.spend.value,company:f.company.value};
    if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(d.email)){msg.className='msg err';msg.textContent=T.bad;f.email.focus();return}
    var btn=f.querySelector('button');btn.disabled=true;msg.className='msg';msg.textContent=T.saving;
    fetch('/api/waitlist',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})
      .then(function(r){return r.json().then(function(j){return{s:r.ok,j:j}})})
      .then(function(x){if(x.s&&x.j.ok){msg.className='msg ok';msg.textContent=T.ok;f.reset();f.want_other.hidden=true}else{msg.className='msg err';msg.textContent=(x.j&&x.j.error)||T.fail}})
      .catch(function(){msg.className='msg err';msg.textContent=T.fail})
      .then(function(){btn.disabled=false});
  });
})();
</script>
</body></html>`;
  return preview ? index.replace('</head>', '<style>a,button{pointer-events:none}h1 .x .pen path{animation:none;stroke-dashoffset:0}</style></head>') : index;
}
