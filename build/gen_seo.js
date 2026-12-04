// Builds static, crawlable SEO pages for Gridwise from the site's own data.
const fs = require('fs'), vm = require('vm'), path = require('path');
const OUT = process.argv[2] || '/home/claude/gridwise-site';
const SITE = 'https://gridwise-lemon.vercel.app';
const ctx = {}; vm.createContext(ctx);
const code = ['funcs.js', 'examples.js', 'content.js'].map(f => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n;\n') +
  '\n;this.__d={FUNCS_RAW,CATS,TIERS,DETAIL,EX,SC_RAW:typeof SC_RAW!="undefined"?SC_RAW:""};';
vm.runInContext(code, ctx);
const { FUNCS_RAW, CATS, TIERS, DETAIL, EX, SC_RAW } = ctx.__d;

const FN = []; { let t = 0; FUNCS_RAW.split('\n').forEach(l => { l = l.trim(); if (!l) return; if (l[0] == '#') { t = +l.slice(1); return } const [n, c, d] = l.split('|'); FN.push({ n, c, d, t, r: FN.length + 1 }) }) }
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = n => { const s = n.toLowerCase().replace(/\./g, '-').replace(/[^a-z0-9-]/g, ''); return s == 'index' || s == 'shortcuts' ? s + '-function' : s };
const today = new Date().toISOString().slice(0, 10);

const CSS = `:root{--g:#107c41;--gt:#0b5c30;--ink:#1d2b24;--mist:#eef6f1;--line:#d7e5dc}*{box-sizing:border-box}body{margin:0;font:16px/1.6 Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:var(--ink);background:#fbfdfc}a{color:var(--gt)}header{background:#0d3b23;color:#fff;padding:14px 20px;display:flex;gap:18px;align-items:center;flex-wrap:wrap}header a{color:#fff;text-decoration:none;font-weight:600}header .logo{font-size:20px;margin-right:auto}main{max-width:820px;margin:0 auto;padding:28px 20px 60px}h1{font-size:34px;line-height:1.2;margin:.2em 0 .3em}h2{font-size:21px;margin:1.6em 0 .4em}code,.mono{font-family:"JetBrains Mono",ui-monospace,Menlo,Consolas,monospace}.syn,.ex{background:var(--mist);border:1px solid var(--line);border-radius:10px;padding:12px 14px;overflow-wrap:anywhere;font-family:"JetBrains Mono",ui-monospace,Menlo,monospace}.tags span{display:inline-block;background:var(--mist);border:1px solid var(--line);border-radius:99px;padding:2px 10px;margin:0 6px 6px 0;font-size:14px}.cta{display:inline-block;background:var(--g);color:#fff;text-decoration:none;font-weight:700;padding:12px 18px;border-radius:10px;margin:8px 8px 0 0}.cta.alt{background:#fff;color:var(--gt);border:2px solid var(--g)}.rel{columns:2;padding-left:18px}.crumb{font-size:14px;color:#557}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid var(--line);padding:8px 6px;text-align:left;vertical-align:top}th{background:var(--mist)}footer{border-top:1px solid var(--line);padding:20px;text-align:center;font-size:14px;color:#557}@media(max-width:600px){h1{font-size:27px}.rel{columns:1}}`;

function page({ title, desc, canon, body, ld }) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${canon}">
<meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${canon}"><meta property="og:image" content="${SITE}/og.png"><meta property="og:site_name" content="Gridwise"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#0d3b23">
<style>${CSS}</style>${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}</head><body>
<header><a class="logo" href="/">Gridwise</a><a href="/#learn">Lessons</a><a href="/#sandbox">Practice sheet</a><a href="/#practice">Games</a><a href="/excel">All functions</a><a href="/excel/shortcuts">Shortcuts</a></header>
<main>${body}</main><footer>Gridwise: learn Excel free, from zero to pro. <a href="/">Home</a> · <a href="/excel">All functions</a> · <a href="/excel/shortcuts">Shortcuts</a> · Contact info is at the bottom of the <a href="/">home page</a>.</footer>
<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};</script><script defer src="/_vercel/insights/script.js"></script></body></html>`;
}

fs.mkdirSync(path.join(OUT, 'excel'), { recursive: true });
const urls = [];
for (const f of FN) {
  const d = DETAIL[f.n], ex = EX[f.n] || (d && d[1]) || '', cat = CATS[f.c], tier = TIERS[f.t] || ['', ''];
  const s = slug(f.n), canon = `${SITE}/excel/${s}`;
  const related = FN.filter(x => x.c == f.c && x.n != f.n).slice(0, 10);
  const why = d ? d[2] : '';
  const title = `${f.n} function in Excel: what it does, syntax & example | Gridwise`;
  const desc = `${f.n} in Excel: ${f.d.replace(/\.$/, '')}.${d ? ` Syntax ${d[0]}.` : ''} Free example you can try instantly, plus ${cat.toLowerCase()} functions to learn next.`.slice(0, 300);
  const tryLink = ex ? `/?try=${encodeURIComponent(ex)}#sandbox` : '/#sandbox';
  const faq = [
    { q: `What does the ${f.n} function do in Excel?`, a: `${f.d}.${why ? ' ' + why : ''}` },
    ...(d ? [{ q: `What is the syntax of ${f.n}?`, a: `${d[0]} Arguments in [square brackets] are optional.` }] : []),
    ...(ex ? [{ q: `What is an example of ${f.n}?`, a: `${ex}` }] : []),
  ];
  const body = `<p class="crumb"><a href="/">Gridwise</a> › <a href="/excel">Excel functions</a> › ${esc(cat)}</p>
<h1>${esc(f.n)} function in Excel</h1>
<p class="tags"><span>${esc(cat)}</span><span>#${f.r} most used of ${FN.length}</span><span>${esc(tier[0])}</span></p>
<p style="font-size:19px">${esc(f.d)}.</p>
${why ? `<h2>Why it is useful</h2><p>${esc(why)}</p>` : ''}
${d ? `<h2>Syntax</h2><div class="syn">${esc(d[0])}</div><p>Arguments in [square brackets] are optional.</p>` : ''}
${ex ? `<h2>Example</h2><div class="ex">${esc(ex)}</div><p>This example uses Gridwise's practice sales table (cells A1:G9). Open it on the free practice sheet to see the result and change the numbers yourself.</p>` : ''}
<p><a class="cta" href="${tryLink}">Try ${esc(f.n)} free on the practice sheet</a><a class="cta alt" href="/#practice">Play Excel games</a></p>
<h2>How to use ${esc(f.n)}</h2><ol><li>Click the cell where you want the answer.</li><li>Type <code>=${esc(f.n)}(</code> and Excel shows the arguments it needs.</li><li>Fill in the arguments${d ? ` in this order: <code>${esc(d[0].replace(/^=/, ''))}</code>` : ''}, then press <b>Enter</b>.</li></ol>
${related.length ? `<h2>More ${esc(cat.toLowerCase())} functions</h2><ul class="rel">${related.map(x => `<li><a href="/excel/${slug(x.n)}">${esc(x.n)}</a></li>`).join('')}</ul>` : ''}
<h2>Learn Excel step by step</h2><p>New to Excel? Gridwise has free <a href="/#learn">lessons from zero</a>, a <a href="/#sandbox">practice spreadsheet</a> that runs real formulas in your browser, <a href="/excel/shortcuts">keyboard shortcuts</a> and <a href="/#practice">games</a> that make it stick.</p>`;
  const ld = [{ '@context': 'https://schema.org', '@type': 'TechArticle', headline: `${f.n} function in Excel`, description: desc, url: canon, dateModified: today, author: { '@type': 'Organization', name: 'Gridwise' }, publisher: { '@type': 'Organization', name: 'Gridwise' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(x => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Gridwise', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Excel functions', item: SITE + '/excel' }, { '@type': 'ListItem', position: 3, name: f.n, item: canon }] }];
  fs.writeFileSync(path.join(OUT, 'excel', s + '.html'), page({ title, desc, canon, body, ld }));
  urls.push([canon, f.t <= 2 ? '0.8' : '0.5']);
}

{
  const canon = `${SITE}/excel`;
  let body = `<h1>Every Excel function, ranked from most to least used</h1><p style="font-size:19px">All ${FN.length} Excel functions in one list, grouped by how often people actually use them. Click any function for its syntax, an example and a free practice sheet.</p><p><a class="cta" href="/#learn">Start the free lessons</a><a class="cta alt" href="/#practice">Play Excel games</a></p>`;
  for (const t of Object.keys(TIERS)) {
    const L = FN.filter(f => f.t == t); if (!L.length) continue;
    body += `<h2>${esc(TIERS[t][0])} (${L.length})</h2><p>${esc(TIERS[t][1])}</p><table><thead><tr><th>#</th><th>Function</th><th>What it does</th></tr></thead><tbody>${L.map(f => `<tr><td>${f.r}</td><td><a href="/excel/${slug(f.n)}"><b>${esc(f.n)}</b></a><br><small>${esc(CATS[f.c])}</small></td><td>${esc(f.d)}</td></tr>`).join('')}</tbody></table>`;
  }
  fs.writeFileSync(path.join(OUT, 'excel', 'index.html'), page({ title: `All ${FN.length} Excel functions ranked by how often they're used | Gridwise`, desc: `The complete list of Excel functions, ranked from most to least used: SUM, IF, XLOOKUP, VLOOKUP and ${FN.length - 4} more, each with syntax, an example and a free practice sheet.`, canon, body, ld: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Excel functions ranked', url: canon } }));
  urls.push([canon, '0.9']);
}

if (SC_RAW) {
  const rows = SC_RAW.split('\n').map(l => l.trim()).filter(Boolean).map(l => l.split('|'));
  const groups = {}; rows.forEach(([w, m, a, g]) => (groups[g || 'Other'] = groups[g || 'Other'] || []).push([w, m, a]));
  const canon = `${SITE}/excel/shortcuts`;
  let body = `<h1>Excel keyboard shortcuts for Windows and Mac</h1><p style="font-size:19px">${rows.length} Excel shortcuts that save the most time, for both Windows and Mac. Practice them in Gridwise's free Shortcut Sprint game.</p><p><a class="cta" href="/#practice">Practice shortcuts in a game</a><a class="cta alt" href="/#shortcuts">Interactive shortcut list</a></p>`;
  for (const g in groups) body += `<h2>${esc(g)}</h2><table><thead><tr><th>Action</th><th>Windows</th><th>Mac</th></tr></thead><tbody>${groups[g].map(([w, m, a]) => `<tr><td>${esc(a)}</td><td class="mono">${esc(w)}</td><td class="mono">${esc(m)}</td></tr>`).join('')}</tbody></table>`;
  fs.writeFileSync(path.join(OUT, 'excel', 'shortcuts.html'), page({ title: `${rows.length} Excel keyboard shortcuts (Windows & Mac) | Gridwise`, desc: `Every Excel shortcut worth knowing, for Windows and Mac: navigation, editing, formatting and formulas. Free cheat sheet plus a game to practice them.`, canon, body }));
  urls.push([canon, '0.9']);
}

const sm = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>${SITE}/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>\n${urls.map(([u, p]) => `<url><loc>${u}</loc><lastmod>${today}</lastmod><priority>${p}</priority></url>`).join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), sm);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('function pages', FN.length, 'sitemap urls', urls.length + 1);
