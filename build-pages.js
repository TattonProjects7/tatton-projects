/* ===========================================================
   build-pages.js
   -----------------------------------------------------------
   Reads projects.js and writes a real, indexable HTML page for
   every project into /work, plus a /work.html index.

   YOU DO NOT NORMALLY NEED TO RUN THIS.
   Vercel runs it automatically every time you commit.

   To run it by hand:   node build-pages.js
   =========================================================== */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const SITE = 'https://www.tatton-projects.co.uk';

/* ---------- load projects.js without a module system ---------- */
const src = fs.readFileSync(path.join(__dirname, 'projects.js'), 'utf8');
const PROJECTS = new Function(src + '; return PROJECTS;')();

/* ---------- load posts.js the same way ---------- */
const postsSrc = fs.readFileSync(path.join(__dirname, 'posts.js'), 'utf8');
const POSTS = new Function(postsSrc + '; return POSTS;')();

/* ---------- and services.js ---------- */
const servicesSrc = fs.readFileSync(path.join(__dirname, 'services.js'), 'utf8');
const SERVICES = new Function(servicesSrc + '; return SERVICES;')();

/* ---------- helpers ---------- */
const esc = (t) => String(t == null ? '' : t)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const plain = (t) => String(t == null ? '' : t)
  .replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();

const paras = (t) => String(t || '').split('\n').filter(Boolean)
  .map((p) => `<p>${esc(p)}</p>`).join('\n            ');

/* ---------- one-take scroll films (same engine as the homepage) ---------- */
const FILMS = 'https://aqulyknvqtmqyysdexob.supabase.co/storage/v1/object/public/web-assets/tatton';
const FILM_HEAD = '<link rel="stylesheet" href="scroll-film.css">\n';
const filmSection = (slug, label, chapters) => `
<!-- ============ ${label.toUpperCase()}, IN ONE TAKE ============ -->
<section class="sf tp-film" aria-label="${label}, in one take"
  data-clip="${FILMS}/${slug}.mp4"
  data-mobile-clip="${FILMS}/${slug}-mobile.mp4?v=2"
  style="padding:0; height: calc(330vh + 160vh); --sf-n: 3">
  <div class="sf__stage">
    <div class="sf__media" aria-hidden="true">
      <picture>
        <source media="(hover: none) and (pointer: coarse), (max-width: 860px)" srcset="${FILMS}/${slug}-mobile-poster.jpg?v=2">
        <img src="${FILMS}/${slug}-poster.jpg" alt="" decoding="async" loading="lazy">
      </picture>
    </div>
    <div class="sf__shade" aria-hidden="true"></div>
${chapters.map((c, i) => `    <div class="sf__chapter" data-align="${i === chapters.length - 1 ? 'right' : 'left'}">
      <div class="sf__copy">
        <p class="sf__kicker">${c.kicker}</p>
        <h2 class="sf__title">${c.title}</h2>
        <p class="sf__body">${c.body}</p>${c.actions ? `
        <div class="sf__actions">
          ${c.actions.map((a) => `<a href="${a.href}" class="btn ${a.ghost ? 'btn-ghost' : 'btn-solid'}">${a.label}</a>`).join('\n          ')}
        </div>` : ''}
      </div>
    </div>`).join('\n')}
    <nav class="sf__steps" aria-label="Chapters">
${chapters.map((c) => `      <button type="button" aria-label="${c.step}"></button>`).join('\n')}
    </nav>
    <div class="sf__progress" aria-hidden="true"><span></span></div>
    <div class="sf__cue" aria-hidden="true"><i></i> Scroll</div>
  </div>
</section>
`;
const OFFICE_FILM = filmSection('office', 'An office fit-out', [
  { step: 'The shell', kicker: 'Commercial · Cat B office fit-out', title: 'An empty floor. <em>A finished office.</em>', body: 'Manchester mill shell to boardroom: partitions, services, joinery and finishes delivered in one programme, with the landlord&rsquo;s building kept running around us.' },
  { step: 'The fit-out', kicker: 'The fit-out', title: 'Glass, timber, light &mdash; <em>then the desks.</em>', body: 'Glazed meeting rooms, acoustic rafts, bench desking and a reception that says who you are. Cat A to Cat B, snag-free on the handover date.' },
  { step: 'Handover', kicker: 'Handover', title: 'Monday morning. <em>Staff in.</em>', body: 'O&amp;M file, certificates and warranties on the desk; keys with the tenant; a landlord who calls us for the next floor.',
    actions: [{ href: '/#enquire', label: 'Talk about a fit-out &rarr;' }, { href: '/office-fit-out-manchester', label: 'Office fit-out', ghost: true }] },
]);
const SERVICES_FILM = filmSection('newbuild', 'What we build', [
  { step: 'What we do', kicker: 'Services · Manchester &amp; Cheshire · UK-wide fit-out', title: 'Structure first. <em>Finish last.</em>', body: 'New build homes, major domestic works, housing developments and commercial fit-out: four things, one site manager, from the first dig to the keys.' },
  { step: 'How we work', kicker: 'How we work', title: 'Priced properly. <em>Programmed honestly.</em>', body: 'A fixed-price quote with the working shown, a programme you can see move, and a site that is tidy at four o&rsquo;clock.' },
  { step: 'Handover', kicker: 'Handover', title: 'Keys in hand, <em>paperwork done.</em>', body: 'Certificates, warranties and the O&amp;M file on the day, and a client who would have us back for the next one.',
    actions: [{ href: '/#enquire', label: 'Talk to us about a project &rarr;' }, { href: '/work', label: 'See the work', ghost: true }] },
]);
const NEWBUILD_FILM = filmSection('newbuild', 'A new build home', [
  { step: 'The structure', kicker: 'New build · Cheshire', title: 'From the first course <em>of brick.</em>', body: 'A one-off home on a private plot: groundworks, structure, roof and glazing under one site manager, from the first dig to the day the keys turn.' },
  { step: 'The build', kicker: 'The build', title: 'Structure, services &mdash; <em>then the finish.</em>', body: 'Blockwork and steel, first fix, plaster, second-fix joinery &mdash; a programme you can see, with a site that is tidy at four o&rsquo;clock.' },
  { step: 'Handover', kicker: 'Handover', title: 'The front door, <em>on the day we said.</em>', body: 'Warranties, certificates and the O&amp;M file in hand &mdash; and a home that looks like the drawings.',
    actions: [{ href: '/#enquire', label: 'Discuss a new build &rarr;' }, { href: '/work', label: 'See the work', ghost: true }] },
]);

const clip = (t, n) => {
  const s = plain(t);
  return s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';
};

/* ---------- shared chrome ---------- */
const nav = (depth, active) => {
  const up = depth ? '../' : '';
  const on = (k) => (k === active ? ' class="active"' : '');
  return `<nav id="nav" aria-label="Main navigation">
  <a href="/" class="brand">
    <img src="${up}images/logo-horizontal-light-type-330.png" width="330" height="109" alt="Tatton Projects"
         onerror="this.outerHTML='<span>Tatton Projects</span>'">
  </a>
  <div class="nav-links">
    <a href="/services"${on('services')}>Services</a>
    <a href="/work"${on('work')}>Work</a>
    <a href="/costs">Costs</a>
    <a href="/finance">Finance</a>
    <a href="/blog">Insight</a>
    <a href="/#land">Land</a>
    <a href="tel:01617062907" class="nav-call">0161 706 2907</a>
  </div>
</nav>`;
};

const footer = (depth) => {
  const up = depth ? '../' : '';
  return `<footer>
  <div class="foot-grid">
    <div class="rise">
      <h3>Let's talk about the site.</h3>
      <div class="cta-row" style="margin-top:26px">
        <a href="tel:01617062907" class="btn btn-solid">Call 0161 706 2907</a>
        <a href="/#enquire" class="btn btn-ghost">Send an enquiry</a>
      </div>
    </div>
    <div class="rise">
      <p class="foot-lbl">Contact</p>
      <a href="tel:01617062907">0161 706 2907</a>
      <a href="mailto:info@tattonprojects.co.uk">info@tattonprojects.co.uk</a>
      <address>Tatton Projects<br>Suite 15, Peel House<br>30 The Downs<br>Altrincham WA14 2PX</address>
      <a href="https://www.google.com/maps?cid=5824344195692267786" rel="noopener">Find us on Google Maps</a>
      <a href="https://www.google.com/maps?cid=5824344195692267786" rel="noopener">Read our Google reviews</a>
      <a href="${up}review" rel="noopener">Leave a review on Google</a>
      <a href="https://find-and-update.company-information.service.gov.uk/company/17553626" rel="noopener">Companies House: 17553626</a>
      <span class="foot-txt">Follow: <a href="https://www.linkedin.com/company/tatton-projects/" rel="noopener">LinkedIn</a> · <a href="https://www.instagram.com/tatton.projects/" rel="noopener">Instagram</a> · <a href="https://www.youtube.com/@tattonprojects" rel="noopener">YouTube</a> · <a href="https://www.tiktok.com/@tattonprojects" rel="noopener">TikTok</a></span>
      <span class="foot-txt">EstiMate: <a href="https://www.esti-mate.app" rel="noopener">Website</a> · <a href="https://www.youtube.com/@estimate-app" rel="noopener">YouTube</a> · <a href="https://www.linkedin.com/company/esti-mate-app/" rel="noopener">LinkedIn</a> · <a href="https://www.instagram.com/estimate.app.uk" rel="noopener">Instagram</a> · <a href="https://www.tiktok.com/@estimate.app" rel="noopener">TikTok</a> · <a href="https://www.google.com/maps?cid=6162024861675261580" rel="noopener">Google</a></span>
      <span class="foot-txt">The Load Bearing Company: <a href="https://www.theloadbearingcompany.co.uk" rel="noopener">Website</a> · <a href="https://www.google.com/maps?cid=1607872291215419791" rel="noopener">Google</a></span>
      <span class="foot-txt">Tatton Interiors: <a href="https://www.tattoninteriors.co.uk" rel="noopener">Website</a> · <a href="tel:01617063880">0161 706 3880</a></span>
    </div>
    <div class="rise">
      <p class="foot-lbl">More</p>
      <a href="/services">Construction services</a>
      <a href="/work">Selected work</a>
      <a href="/costs">What things cost</a>
      <a href="/finance">Project finance</a>
      <a href="/blog">Insight</a>
      <a href="https://www.tattoninteriors.co.uk" rel="noopener">Tatton Interiors — drylining, partitions, ceilings, joinery &amp; glazing packages</a>
      <a href="https://www.silopod.co.uk" rel="noopener">SiloPod — acoustic pods</a>
      <a href="https://www.esti-mate.app" rel="noopener">EstiMate — quoting &amp; contracts app</a>
      <a href="https://www.apex-carnivore.com" rel="noopener">APEX — carnivore recipes &amp; training app</a>
      <a href="https://www.theloadbearingcompany.co.uk" rel="noopener">The Load Bearing Company — structural alterations &amp; steel</a>
      <a href="/builders-altrincham">Builders in Altrincham</a>
      <a href="/builders-manchester">Builders in Manchester</a>
      <a href="/home-builders-altrincham">Home builders Altrincham</a>
      <a href="/home-builders-manchester">Home builders Manchester</a>
      <a href="/extension-builders-altrincham">Extension builders Altrincham</a>
      <a href="/extension-builders-manchester">Extension builders Manchester</a>
      <a href="/property-refurbishment-altrincham">Property refurbishment Altrincham</a>
      <a href="/property-refurbishment-manchester">Property refurbishment Manchester</a>
      <a href="/builders-wilmslow">Builders in Wilmslow</a>
      <a href="/builders-alderley-edge">Builders in Alderley Edge</a>
      <a href="/builders-sale">Builders in Sale</a>
      <a href="/builders-bowdon">Builders in Bowdon</a>
      <a href="/builders-knutsford">Builders in Knutsford</a>
      <a href="/builders-mobberley">Builders in Mobberley</a>
      <a href="/builders-hale">Builders in Hale</a>
      <a href="/builders-urmston">Builders in Urmston</a>
      <a href="/builders-didsbury">Builders in Didsbury</a>
      <a href="/house-renovations-altrincham">Kitchen refurbishment &amp; renovations Altrincham</a>
      <a href="/basement-conversions-altrincham">Basement conversions Altrincham</a>
      <a href="/office-fit-out-manchester">Office fit-out Manchester</a>
      <a href="/commercial-refurbishment-manchester">Commercial refurbishment Manchester</a>
      <a href="/cat-a-cat-b-fit-out">Cat A &amp; Cat B fit-out</a>
      <a href="/office-fit-out-altrincham">Office fit-out Altrincham</a>
      <a href="/office-fit-out-stockport">Office fit-out Stockport</a>
      <a href="/fit-out-contractors-cheshire">Fit-out &amp; shopfitters Cheshire</a>
      <a href="/industrial-units-warehouses">Self storage &amp; industrial units</a>
    </div>
  </div>
  <div class="foot-btm">
    <span>© 2026 Tatton Projects of Cheshire Limited · <b>Part of the DPG Holdings MCR group</b></span>
    <span>New builds · Developments · Fit-out</span>
  </div>
  <p class="foot-legal">Tatton Projects is the trading name of Tatton Projects of Cheshire Limited, company no. 17553626, registered in England and Wales and incorporated on 30 October 2026. Registered office: Suite 15, Peel House, 30 The Downs, Altrincham WA14 2PX. Part of the DPG Holdings MCR Limited group (company no. 17552180, Piccadilly Business Centre, Unit C Aldow Enterprise Park, Blackett Street, Manchester M12 6AE).</p>
</footer>`;
};

const head = ({ title, desc, canonical, image, depth, extraSchema, ogType = 'article', active, extraHead = '' }) => {
  const up = depth ? '../' : '';
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0C0C0D">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="index, follow, max-image-preview:large">

<meta property="og:type" content="${ogType}">
<meta property="og:locale" content="en_GB">
<meta property="og:site_name" content="Tatton Projects">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${image}">

<link rel="icon" href="${up}images/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="${up}images/favicon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400&family=Archivo:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${up}styles.css">
${extraHead}${extraSchema}
</head>
<body>
<script>document.documentElement.className += ' js';</script>

<a class="skip" href="#main">Skip to content</a>
<div id="prog"></div>

${nav(depth, active)}
`;
};

/* ---------- one project page ---------- */
function projectPage(p, i, all) {
  const url = `${SITE}/work/${p.id}`;
  const img = p.hero ? `${SITE}/${p.hero}` : `${SITE}/images/sentric-01-lounge.jpg`;

  const bits = [p.type, p.location, p.value].filter(Boolean).join(' · ');
  const primaryType = (p.type || '').split('·')[0].trim();
  const _n = p.name.toLowerCase(), _t = primaryType.toLowerCase();
  const typePart = primaryType && !_n.includes(_t) && !_t.includes(_n) ? primaryType : '';
  const segs = [typePart, p.location].filter(Boolean).join(', ');
  /* optional p.seoTitle / p.metaDescription override the generated title and description */
  let title = p.seoTitle ? `${p.seoTitle} | Tatton Projects` : `${p.name}${segs ? ' — ' + segs : ''} | Tatton Projects`;
  if (!p.seoTitle && title.length > 62) title = `${p.name}${typePart ? ' — ' + typePart : ''} | Tatton Projects`;
  if (!p.seoTitle && title.length > 62) title = `${p.name} | Tatton Projects`;
  const desc = clip(p.metaDescription || p.blurb, 155);

  const others = all.filter((x) => x.id !== p.id).slice(0, 3);

  const factRows = Object.assign({}, p.location ? { Location: p.location } : {}, p.facts || {},
    p.year && !(p.facts || {}).Completed ? { Completed: p.year } : {});
  const facts = Object.keys(factRows)
    .filter((k) => factRows[k])
    .map((k) => `<li><span>${esc(k)}</span> <b>${esc(factRows[k])}</b></li>`)
    .join('\n            ');

  const gallery = (p.gallery || []).map((g) =>
    `<figure data-src="../${esc(g.src)}" data-cap="${esc(g.cap)}">
        <img src="../${esc(g.src)}" alt="${esc(g.cap)}" loading="lazy"
             onerror="var f=this.closest('figure'); if(f) f.remove();">
        <figcaption>${esc(g.cap)}</figcaption>
      </figure>`).join('\n      ');

  /* --- schema: Article + Breadcrumb + images --- */
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${p.name} — ${p.type}${p.location ? ', ' + p.location : ''}`,
    description: plain(p.blurb) + (p.attribution ? ' ' + plain(p.attribution) : ''),
    articleBody: plain(p.overview),
    datePublished: (p.year && /^\d{4}$/.test(p.year)) ? `${p.year}-01-01` : '2026-01-01',
    author: { '@type': 'Person', name: 'Dave Groom' },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE}/#organisation`,
      name: 'Tatton Projects',
      logo: { '@type': 'ImageObject', url: `${SITE}/images/logo-horizontal-light-type.png` }
    },
    image: [img].concat((p.gallery || []).slice(0, 4).map((g) => `${SITE}/${g.src}`)),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    about: [{ '@type': 'Thing', name: p.type }].concat(p.location ? [{ '@type': 'Place', name: p.location }] : []),
    keywords: [p.type, p.location].concat(p.scope || []).filter(Boolean).join(', ')
  };
  if (p.location) {
    article.locationCreated = {
      '@type': 'Place',
      name: p.location,
      address: { '@type': 'PostalAddress', addressLocality: p.location.split(',')[0].trim(), addressCountry: 'GB' }
    };
  }

  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE}/work` },
      { '@type': 'ListItem', position: 3, name: p.name, item: url }
    ]
  };

  const schema = [article, crumbs]
    .map((d) => `<script type="application/ld+json">\n${JSON.stringify(d, null, 2)}\n</script>`)
    .join('\n');

  return head({ title, desc, canonical: url, image: img, depth: 1, extraSchema: schema }) + `
<main id="main">

<article>

  <div class="crumb">
    <a href="/">Home</a> <span>/</span>
    <a href="/work">Work</a> <span>/</span>
    <b>${esc(p.name)}</b>
  </div>

  <header class="cs-hero">
    ${p.hero
      ? `<div class="bg"><img src="../${esc(p.hero)}" alt="${esc(p.name)}"
           onerror="this.parentNode.className='noimg'; this.remove();"></div>`
      : `<div class="noimg"></div>`}
    <div class="cs-in">
      <p class="eyebrow">${esc(p.type)}${p.year ? ' · ' + esc(p.year) : ''}</p>
      <h1>${esc(p.name)}</h1>
      <div class="cs-meta">
        ${p.value ? `<span>Value <b>${esc(p.value)}</b></span>` : ''}
        ${p.location ? `<span>Location <b>${esc(p.location)}</b></span>` : ''}
        ${p.client ? `<span>Client <b>${esc(p.client)}</b></span>` : ''}
      </div>
      ${p.attribution ? `<p class="attrib">${esc(p.attribution)}</p>` : ''}
    </div>
  </header>

  ${p.video ? `<section class="cs-video">
    <figure${p.video.portrait ? ' class="portrait"' : ''}>
      <video src="${esc(p.video.src)}" poster="${p.video.poster ? '../' + esc(p.video.poster) : (p.hero ? '../' + esc(p.hero) : '')}"
        preload="none" muted loop playsinline controls
        aria-label="${esc(p.video.label || p.name + ' walkthrough')}"></video>
      ${p.video.cap ? `<figcaption><span>${esc(p.video.cap)}</span><img src="../images/logo-horizontal-light-type-330.png" width="330" height="109" alt="Tatton Projects" loading="lazy" decoding="async"></figcaption>` : ''}
    </figure>
  </section>
  <style>
    .cs-video{padding:clamp(28px,4vw,56px) var(--gutter,24px) 0}
    .cs-video figure{margin:0 auto;max-width:1100px;border:1px solid var(--line-soft,#2a2c30);border-radius:4px;overflow:hidden;background:var(--ink-2,#141517)}
    .cs-video video{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#000}
    .cs-video figure.portrait{max-width:440px}
    .cs-video figure.portrait video{aspect-ratio:9/16}
    .cs-video figcaption{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 16px;font-family:var(--mono,ui-monospace,monospace);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold-dim,#a98a3a)}
    .cs-video figcaption img{height:22px;width:auto;opacity:.9}
  </style>` : ''}

  <section>
    <div class="cs-two">
      <div class="cs-ov">
        ${paras(p.overview)}
      </div>
      ${facts ? `<div>
        <p class="eyebrow" style="margin-bottom:18px">Project facts</p>
        <ul class="facts">
            ${facts}
        </ul>
      </div>` : '<div></div>'}
    </div>
  </section>

  ${(p.scope || []).length ? `<section class="scope-sec">
    <p class="eyebrow">What we did</p>
    <h2>Scope of <em>works.</em></h2>
    <ul class="scope">
      ${p.scope.map((s) => `<li>${esc(s)}</li>`).join('\n      ')}
    </ul>
  </section>` : ''}

  ${(p.challenge || p.outcome) ? `<section>
    <div class="co">
      ${p.challenge ? `<div><p class="eyebrow">The challenge</p><h3>What made it hard.</h3><p>${esc(p.challenge)}</p></div>` : ''}
      ${p.outcome ? `<div><p class="eyebrow">The outcome</p><h3>How it finished.</h3><p>${esc(p.outcome)}</p></div>` : ''}
    </div>
  </section>` : ''}

  ${gallery ? `<div class="gal">
      ${gallery}
  </div>` : ''}

  <section class="cs-ref">
    <p class="eyebrow">References</p>
    <p>${p.testimonial ? `<q>${esc(p.testimonial.quote)}</q> <span class="cs-ref-by">${esc(p.testimonial.by)}</span>` : `References from this client are available on request. Tatton Projects is reviewed on <a href="https://www.google.com/maps?cid=5824344195692267786" rel="noopener">Google</a>; every review there is from a real client.`}</p>
  </section>
  <style>.cs-ref{padding:0 var(--gutter,24px) clamp(28px,4vw,56px)}.cs-ref p{max-width:760px;margin:10px auto 0;color:var(--muted,#b9b9b9);font-size:15px;line-height:1.6}.cs-ref .eyebrow{text-align:center}.cs-ref q{color:var(--text,#f2f2f2);font-family:var(--serif);font-size:20px}.cs-ref-by{display:block;margin-top:8px;font-family:var(--mono,ui-monospace,monospace);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold-dim,#a98a3a)}.cs-ref a{color:var(--gold,#d4ac3c)}</style>

  <section style="text-align:center">
    <h2 style="font-family:var(--serif);font-weight:400;font-size:clamp(28px,3.6vw,46px);line-height:1.08;margin-bottom:16px">Got something <em style="font-style:italic;color:var(--gold)">similar?</em></h2>
    <p class="lede" style="margin:0 auto 28px">Send us the floor, the plot or the drawing. You'll get a written cost plan from the person who'd run the job.</p>
    <div class="cta-row" style="justify-content:center">
      <a href="/#enquire" class="btn btn-solid">Start a conversation →</a>
      <a href="tel:01617062907" class="btn btn-ghost">0161 706 2907</a>
    </div>
  </section>

</article>

<div class="cs-next">
  ${others.map((o) => `<a href="/work/${esc(o.id)}">
    ${o.value ? `<div class="v">${esc(o.value)}</div>` : ''}
    <h4>${esc(o.name)}</h4>
    <p class="loc">${esc(o.location)}</p>
  </a>`).join('\n  ')}
</div>

</main>

${footer(1)}

<div id="lb"><img id="lbImg" alt=""><span class="cap" id="lbCap"></span></div>

<script src="../page.js"></script>
<script src="../nav.js" defer></script>
<script>
/* gallery lightbox */
(function () {
  var lb = document.getElementById('lb'),
      im = document.getElementById('lbImg'),
      cp = document.getElementById('lbCap');
  [].forEach.call(document.querySelectorAll('.gal figure'), function (f) {
    f.addEventListener('click', function () {
      im.src = f.dataset.src; im.alt = f.dataset.cap || ''; cp.textContent = f.dataset.cap; lb.classList.add('on');
    });
  });
  if (lb) lb.addEventListener('click', function () { lb.classList.remove('on'); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lb) lb.classList.remove('on');
  });
})();
</script>
</body>
</html>
`;
}

/* ---------- the /work index ---------- */
function workIndex(all) {
  const schema = [{
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Selected work — Tatton Projects',
    description: 'Completed new build homes, housing developments and commercial fit-out projects across Manchester and Cheshire.',
    url: `${SITE}/work`,
    hasPart: all.map((p) => ({
      '@type': 'Article',
      headline: p.name,
      description: plain(p.blurb) + (p.attribution ? ' ' + plain(p.attribution) : ''),
      url: `${SITE}/work/${p.id}`
    }))
  }, {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE}/work` }
    ]
  }].map((d) => `<script type="application/ld+json">\n${JSON.stringify(d, null, 2)}\n</script>`).join('\n');

  const cards = all.map((p) => `
    <a class="proj${p.live ? ' live' : ''}" href="/work/${esc(p.id)}" data-t="${esc(p.sector)}">
      <div class="shot">
        ${p.card
          ? `<img src="${esc(p.card)}" alt="${esc(p.name)}" loading="lazy" onerror="this.remove()">`
          : `<span class="noimg">Photograph<br>${esc(p.name)}</span>`}
        ${p.year ? `<span class="yr">${esc(p.year)}</span>` : ''}
      </div>
      <div class="pbody">
        <div>
          ${p.value ? `<div class="val">${esc(p.value)}</div>` : ''}
          <h4>${esc(p.name)}</h4>
          <p class="loc">${esc(p.location)}</p>
          <p class="desc">${esc(p.blurb)}</p>
          ${p.attribution ? `<span class="pre">Pre-Tatton · Dave Groom</span>` : ''}
        </div>
        <span class="type">${esc(p.type)}</span>
      </div>
    </a>`).join('\n');

  return head({
    title: "Our Projects: Fit-Outs, Extensions & New Builds | Tatton Projects",
    desc: "Completed projects with photos: a £400K Knutsford new build, £120K and £160K Didsbury extensions, a Hale basement and office fit-outs. 0161 706 2907.",
    canonical: `${SITE}/work`,
    image: `${SITE}/images/sentric-01-lounge.jpg`,
    depth: 0,
    extraSchema: schema,
    extraHead: FILM_HEAD
  }) + `
<main id="main">

<header class="page-head">
  <div class="hero-inner">
    <div class="crumb" style="margin-bottom:20px">
      <a href="/">Home</a> <span>/</span> <b>Work</b>
    </div>
    <p class="eyebrow ln"><span style="animation-delay:.3s">Selected work</span></p>
    <h1>
      <span class="ln"><span style="animation-delay:.45s">A hundred and ten projects delivered.</span></span>
      <span class="ln"><span style="animation-delay:.58s"><em>${all.length} we can show you.</em></span></span>
    </h1>
    <div class="ln"><p class="lede" style="animation-delay:.75s">Over 110 completed since 2020. Most clients would rather we didn't publish theirs — these are the ones we can. Every project below has its own page.</p></div>
  </div>
</header>
${OFFICE_FILM}

<section>
  <div class="filters rise">
    <button class="filter on" data-f="all">All</button>
    <button class="filter" data-f="fitout">Fit-out</button>
    <button class="filter" data-f="resi">New build &amp; homes</button>
    <button class="filter" data-f="retail">Retail</button>
    <button class="filter" data-f="hosp">Hospitality</button>
  </div>

  <div class="projects">${cards}
  </div>
</section>

</main>

${footer(0)}

<script src="scroll-film.js" defer></script>
<script src="page.js"></script>
<script src="nav.js" defer></script>
<script>
(function () {
  var cards = [].slice.call(document.querySelectorAll('.proj'));
  [].forEach.call(document.querySelectorAll('.filter'), function (b) {
    b.addEventListener('click', function () {
      [].forEach.call(document.querySelectorAll('.filter'), function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      var f = b.dataset.f;
      cards.forEach(function (c) { c.classList.toggle('hide', f !== 'all' && c.dataset.t !== f); });
    });
  });
})();
</script>
</body>
</html>
`;
}

/* ---------- blog posts: markdown-lite renderer (server port of blog.js) ---------- */
const inlineMd = (t) => esc(t)
  .replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\*(.+?)\*/g, '<em>$1</em>');

function renderPostBody(body) {
  const lines = String(body || '').split('\n');
  const out = [];
  let list = null;
  const closeList = () => { if (list) { out.push('<ul>' + list.join('') + '</ul>'); list = null; } };

  /* alt text for [image:...] = the [caption:...] on the next line, else the file name */
  const altFor = (i, file) => {
    for (let j = i + 1; j < lines.length; j++) {
      const n = lines[j].trim();
      if (!n) continue;
      if (n.indexOf('[caption:') === 0) return n.slice(9).replace(/\]\s*$/, '').trim();
      break;
    }
    return file.replace(/\.[a-z0-9]+$/i, '').replace(/[-_]+/g, ' ').replace(/\b\d+\b/g, '').replace(/\s+/g, ' ').trim();
  };

  lines.forEach((raw, i) => {
    const l = raw.trim();
    if (!l) { closeList(); return; }
    if (l.indexOf('## ') === 0) {
      closeList(); out.push('<h2>' + inlineMd(l.slice(3)) + '</h2>');
    } else if (l.indexOf('- ') === 0) {
      if (!list) list = [];
      list.push('<li>' + inlineMd(l.slice(2)) + '</li>');
    } else if (l.indexOf('> ') === 0) {
      closeList(); out.push('<blockquote>' + inlineMd(l.slice(2)) + '</blockquote>');
    } else if (l.indexOf('[image:') === 0) {
      closeList();
      const f = l.slice(7).replace(']', '').trim();
      out.push('<figure class="post-img"><img src="../images/' + esc(f) +
               '" alt="' + esc(altFor(i, f)) + '" loading="lazy" onerror="var g=this.closest(\'figure\'); if(g) g.remove();"></figure>');
    } else if (l.indexOf('[caption:') === 0) {
      closeList();
      const c = l.slice(9).replace(']', '').trim();
      out.push('<p class="post-cap">' + esc(c) + '</p>');
    } else {
      closeList(); out.push('<p>' + inlineMd(l) + '</p>');
    }
  });
  closeList();
  return out.join('\n      ');
}

/* ---------- blog.html list: the same cards blog.js renders, written at build ---------- */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];
const niceDate = (iso) => {
  const d = new Date(iso + 'T00:00:00');
  return isNaN(d) ? iso : `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

function blogList(all) {
  return all.map((p, i) => `  <article class="post rise${i === 0 ? ' lead' : ''}" data-post="${esc(p.slug)}">
    ${p.image ? `<div class="post-shot"><img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy"
      onerror="var d=this.closest('.post-shot'); if(d) d.remove();"></div>` : ''}
    <div class="post-body">
      <p class="post-meta">
        <span class="cat">${esc(p.category || 'Note')}</span>
        <time datetime="${esc(p.date)}">${niceDate(p.date)}</time>
        ${p.readTime ? `<span>${esc(p.readTime)} read</span>` : ''}
      </p>
      <h2><a href="blog/${esc(p.slug)}" style="color:inherit;text-decoration:none">${esc(p.title)}</a></h2>
      <p class="post-sum">${esc(p.summary)}</p>
      <span class="post-more">Read it →</span>
    </div>
  </article>`).join('\n');
}

/* ---------- one static blog post page (so each post can rank on its own) ---------- */
function blogPostPage(p, all) {
  const url = `${SITE}/blog/${p.slug}`;
  const img = p.image ? `${SITE}/${p.image}` : `${SITE}/images/sentric-01-lounge.jpg`;
  const base = p.seoTitle || p.title;
  const title = `${base} | Tatton Projects`.length > 65 ? base : `${base} | Tatton Projects`;
  /* optional p.metaDescription: the search snippet, when it should differ from the on-page summary */
  const desc = clip(p.metaDescription || p.summary, 155);
  /* related posts: same category first, then the rest in list order (newest first) */
  const rest = all.filter((x) => x.slug !== p.slug);
  const others = rest.filter((x) => x.category === p.category)
    .concat(rest.filter((x) => x.category !== p.category))
    .slice(0, 2);

  const posting = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: plain(p.summary),
    datePublished: p.date,
    dateModified: p.updated || p.date,
    author: { '@type': 'Person', name: p.author || 'Dave Groom' },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE}/#organisation`,
      name: 'Tatton Projects',
      logo: { '@type': 'ImageObject', url: `${SITE}/images/logo-horizontal-light-type.png` }
    },
    image: img,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url }
  };

  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Insight', item: `${SITE}/blog` },
      { '@type': 'ListItem', position: 3, name: p.title, item: url }
    ]
  };

  /* optional p.faqs: [[question, answer], ...] rendered after the body, with FAQPage schema */
  const faqs = p.faqs || [];
  const faqSchema = faqs.length ? [{
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: plain(q),
      acceptedAnswer: { '@type': 'Answer', text: plain(a).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') }
    }))
  }] : [];

  const schema = [posting, crumbs].concat(faqSchema)
    .map((d) => `<script type="application/ld+json">\n${JSON.stringify(d, null, 2)}\n</script>`)
    .join('\n');

  return head({ title, desc, canonical: url, image: img, depth: 1, extraSchema: schema }) + `
<style>
/* Standalone page version of the blog reader's headline style */
.art h1 {
  font-family: var(--serif); font-weight: 400;
  font-size: clamp(30px, 4.4vw, 54px); line-height: 1.08;
  letter-spacing: -.015em; margin: 6px 0 20px; color: var(--stone);
}
.art { padding-bottom: 40px; }
</style>
<main id="main">

<article class="art">
  <div class="crumb" style="margin-bottom:26px">
    <a href="/">Home</a> <span>/</span>
    <a href="/blog">Insight</a> <span>/</span>
    <b>${esc(p.title)}</b>
  </div>

  <header class="art-head">
    <p class="post-meta">
      <span class="cat">${esc(p.category || 'Note')}</span>
      <time datetime="${esc(p.date)}">${esc(p.date)}</time>
      ${p.updated ? `<span>Updated <time datetime="${esc(p.updated)}">${esc(p.updated)}</time></span>` : ''}
      ${p.readTime ? `<span>${esc(p.readTime)} read</span>` : ''}
    </p>
    <h1>${esc(p.title)}</h1>
    <p class="art-sum">${esc(p.summary)}</p>
    <p class="art-by">By ${esc(p.author || 'Dave Groom')} · Tatton Projects</p>
  </header>
  ${p.image ? `<div class="art-hero"><img src="../${esc(p.image)}" alt="${esc(p.title)}"
      onerror="var d=this.closest('.art-hero'); if(d) d.remove();"></div>` : ''}
  <div class="art-body">
      ${renderPostBody(p.body)}${faqs.length ? `
      ${renderPostBody('## ' + (p.faqTitle || 'Questions people ask') + '\n\n' + faqs.map(([q, a]) => `**${q}** ${a}`).join('\n\n'))}` : ''}
  </div>

  <div class="art-cta">
    <h2>Got a project like this?</h2>
    <p class="lede" style="margin:0 auto 26px">Feasibility, cost plan, or a straight answer on whether a building is worth taking.</p>
    <div class="cta-row" style="justify-content:center">
      <a href="/#enquire" class="btn btn-solid">Send an enquiry →</a>
      <a href="tel:01617062907" class="btn btn-ghost">0161 706 2907</a>
    </div>
  </div>

  ${others.length ? `<div class="art-next">
    ${others.map((o) => `<a href="/blog/${esc(o.slug)}" style="display:block;color:inherit;text-decoration:none;padding:30px;background:var(--ink)">
      <span class="cat">${esc(o.category || 'Note')}</span>
      <h4 style="margin-top:10px">${esc(o.title)}</h4>
      <p class="loc">${esc(o.date)}</p>
    </a>`).join('\n    ')}
  </div>` : ''}
</article>

</main>

${footer(1)}

<script src="../page.js"></script>
<script src="../nav.js" defer></script>
</body>
</html>
`;
}

/* ---------- where else to find us (every service page) ---------- */
const FIND_US = [
  ['Google', 'Five-star reviews', 'Read what clients say on our Google Business Profile, or leave a review of your own job.', 'https://www.google.com/maps?cid=5824344195692267786'],
  ['Google', 'Leave us a review', 'Had work done by us? Two minutes on Google helps the next family find a builder they can trust.', 'https://g.page/r/CQqJ2PEvOtRQEAE/review'],
  ['LinkedIn', 'Tatton Projects on LinkedIn', 'Project updates, handovers and what we&rsquo;re building across Manchester and Cheshire.', 'https://www.linkedin.com/company/tatton-projects/'],
  ['Instagram', '@tatton.projects', 'Before, during and after photos straight from site.', 'https://www.instagram.com/tatton.projects/'],
  ['YouTube', 'Site walkthrough films', 'Walkthrough films of our jobs, from strip-out to handover.', 'https://www.youtube.com/@tattonprojects'],
  ['TikTok', '@tattonprojects', 'Short clips straight from our sites.', 'https://www.tiktok.com/@tattonprojects'],
  ['Accreditation', 'Federation of Master Builders', 'Vetted FMB member, Constructionline Gold and CITB registered, with CSCS-carded site staff.', 'https://www.fmb.org.uk/'],
  ['Companies House', 'Tatton Projects of Cheshire Ltd', 'Company no. 17553626, part of the DPG Holdings MCR group.', 'https://find-and-update.company-information.service.gov.uk/company/17553626'],
  ['Sister company', 'The Load Bearing Company', 'Our structural team: steel beams, RSJs and load-bearing wall removal across the North West.', 'https://www.theloadbearingcompany.co.uk'],
  ['Our software', 'EstiMate', 'The quoting and contracts app we built to price our own jobs, now used by UK builders.', 'https://www.esti-mate.app']
];

/* ---------- service pages (from services.js) ---------- */
/* "*words*" in a heading show in gold italics */
const gold = (t) => esc(t).replace(/\*(.+?)\*/g, '<em>$1</em>');

const ldScripts = (docs) => docs
  .map((d) => `<script type="application/ld+json">\n${JSON.stringify(d, null, 2)}\n</script>`)
  .join('\n');

const projectCard = (p) => `<a class="proj" href="/work/${esc(p.id)}">
      <div class="shot">
        ${p.card
          ? `<img src="${esc(p.card)}" alt="${esc(p.name)}" loading="lazy" onerror="this.remove()">`
          : `<span class="noimg">Photograph<br>${esc(p.name)}</span>`}
        ${p.year ? `<span class="yr">${esc(p.year)}</span>` : ''}
      </div>
      <div class="pbody">
        <div>
          ${p.value ? `<div class="val">${esc(p.value)}</div>` : ''}
          <h4>${esc(p.name)}</h4>
          <p class="loc">${esc(p.location)}</p>
          <p class="desc">${esc(p.blurb)}</p>
          ${p.attribution ? `<span class="pre">Pre-Tatton · Dave Groom</span>` : ''}
        </div>
        <span class="type">${esc(p.type)}</span>
      </div>
    </a>`;

const callButtons = (label, center, href) => `<div class="cta-row"${center ? ' style="justify-content:center"' : ''}>
        <a href="${esc(href || '/#enquire')}" class="btn btn-solid">${esc(label)}</a>
        <a href="tel:01617062907" class="btn btn-ghost">0161 706 2907</a>
      </div>`;

function servicePage(s, all) {
  const url = `${SITE}/${s.id}`;
  const img = `${SITE}/${s.hero}`;
  const others = all.filter((x) => x.id !== s.id);
  const work = (s.projects || []).map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
  const faqs = s.faqs || [];

  const schema = ldScripts([{
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: s.name,
    description: s.description,
    url,
    image: img,
    provider: {
      '@type': 'GeneralContractor',
      '@id': `${SITE}/#organisation`,
      name: 'Tatton Projects',
      url: `${SITE}/`,
      telephone: '+441617062907',
      email: 'info@tattonprojects.co.uk',
      image: `${SITE}/images/sentric-01-lounge.jpg`,
      logo: `${SITE}/images/logo-horizontal-light-type.png`,
      priceRange: '£££',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Suite 15, Peel House, 30 The Downs',
        addressLocality: 'Altrincham',
        addressRegion: 'Greater Manchester',
        postalCode: 'WA14 2PX',
        addressCountry: 'GB'
      },
      geo: { '@type': 'GeoCoordinates', latitude: 53.3873, longitude: -2.3499 },
      hasMap: 'https://www.google.com/maps?cid=5824344195692267786',
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Greater Manchester' },
        { '@type': 'AdministrativeArea', name: 'Cheshire' },
        { '@type': 'Country', name: 'United Kingdom' }
      ],
      memberOf: [
        { '@type': 'Organization', name: 'Federation of Master Builders', url: 'https://www.fmb.org.uk/' },
        { '@type': 'Organization', name: 'Constructionline', url: 'https://www.constructionline.co.uk/' }
      ],
      sameAs: [
        'https://www.linkedin.com/company/tatton-projects/',
        'https://www.instagram.com/tatton.projects/',
        'https://www.google.com/maps?cid=5824344195692267786',
        'https://www.youtube.com/@tattonprojects',
        'https://find-and-update.company-information.service.gov.uk/company/17553626'
      ]
    },
    areaServed: s.areaServed || [
      { '@type': 'AdministrativeArea', name: 'Greater Manchester' },
      { '@type': 'AdministrativeArea', name: 'Cheshire' }
    ],
    serviceType: s.serviceType
  }, {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services` },
      { '@type': 'ListItem', position: 3, name: s.name, item: url }
    ]
  }].concat(faqs.length ? [{
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({
      '@type': 'Question', name: q,
      acceptedAnswer: { '@type': 'Answer', text: a }
    }))
  }] : []).concat(s.updated ? [{
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: s.title,
    about: { '@id': `${url}#service` },
    dateModified: s.updated
  }] : []));

  const film = s.id === 'new-build-homes-cheshire';
  return head({ title: s.title, desc: s.description, canonical: url, image: img, depth: 0, extraSchema: schema, ogType: 'website', active: s.nav || 'services', extraHead: film ? FILM_HEAD : '' }) + `
<!-- Built by build-pages.js from services.js. Edit services.js, not this file. -->
<main id="main" class="svc">

<header class="svc-hero">
  <div class="svc-hero-in">
    <div class="svc-copy">
      <div class="crumb">
        <a href="/">Home</a> <span>/</span>
        <a href="/services">Services</a> <span>/</span>
        <b>${esc(s.short)}</b>
      </div>
      <p class="eyebrow">${esc(s.eyebrow)}</p>
      <h1>${gold(s.h1)}</h1>
      <p class="lede">${esc(s.lede)}</p>${s.updated ? `
      <p class="svc-note svc-updated">Updated <time datetime="${esc(s.updated)}">${niceDate(s.updated)}</time></p>` : ''}
      ${callButtons(s.ctaButton, false, s.ctaHref)}
      <div class="hero-meta">
        ${(s.heroFacts || []).map(([k, v]) => `<span>${esc(k)} <b>${esc(v)}</b></span>`).join('\n        ')}
      </div>
    </div>
    <figure class="svc-shot">
      <img src="${esc(s.hero)}" alt="${esc(s.heroCaption)}"
           onerror="var f=this.closest('figure'); if(f) f.remove();">
      <figcaption>${esc(s.heroCaption)}</figcaption>
    </figure>
  </div>
</header>
${film ? NEWBUILD_FILM : ''}

<section>
  <div class="cs-two">
    <div class="svc-ov rise">
      <p class="eyebrow">${esc(s.introEyebrow)}</p>
      <h2 class="svc-h2">${gold(s.introHeading)}</h2>
      ${(s.intro || []).map((t, i) => `<p${i === 0 ? ' class="big"' : ''}>${esc(t)}</p>`).join('\n      ')}${(s.introLinks || []).length ? `
      <p class="svc-note">Nearby: ${s.introLinks.map(([t, h]) => `<a href="${esc(h)}">${esc(t)}</a>`).join(' · ')}</p>` : ''}${s.partner ? `
      <p class="svc-note">Specialist interiors partner: <a href="${esc(s.partner.href)}" rel="noopener">${esc(s.partner.name)}</a>. ${esc(s.partner.text)}</p>` : ''}${s.video ? `
      <figure class="svc-video">
        <video src="${esc(s.video.src)}" poster="${esc(s.video.poster || s.hero)}"
          preload="none" muted loop playsinline controls
          aria-label="${esc(s.video.label || s.short + ' walkthrough')}"></video>
        <figcaption><span>${esc(s.video.cap || '')}</span>${s.video.link ? `<a href="${esc(s.video.link)}">See the full project →</a>` : ''}</figcaption>
      </figure>
      <style>
        .svc-video{margin:28px 0 0;border:1px solid var(--line-soft,#2a2c30);border-radius:4px;overflow:hidden;background:var(--ink-2,#141517)}
        .svc-video video{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#000}
        .svc-video figcaption{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 16px;padding:12px 16px;font-family:var(--mono,ui-monospace,monospace);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold-dim,#a98a3a)}
        .svc-video figcaption a{color:var(--gold,#d4ac3c);text-decoration:none}
      </style>` : ''}
    </div>
    <aside class="rise">
      <p class="eyebrow" style="margin-bottom:18px">${esc(s.factsTitle)}</p>
      <ul class="facts">
        ${(s.facts || []).map(([k, v]) => `<li><span>${esc(k)}</span> <b>${esc(v)}</b></li>`).join('\n        ')}
      </ul>
      ${s.factsNote ? `<p class="svc-note">${esc(s.factsNote)} <a href="/costs">Full cost guide →</a></p>` : ''}
    </aside>
  </div>
</section>

<section class="svc-what">
  <div class="sec-head rise">
    <p class="eyebrow">What we do</p>
    <h2>${gold(s.cardsHeading)}</h2>
  </div>
  <div class="cav-grid">
    ${(s.cards || []).map(([h, p], i) => `<div class="cav rise">
      <span class="cav-n">${String(i + 1).padStart(2, '0')}</span>
      <h3>${esc(h)}</h3>
      <p>${esc(p)}</p>
    </div>`).join('\n    ')}
  </div>
</section>

${(s.scope || []).length ? `<section class="scope-sec">
  <p class="eyebrow">Scope</p>
  <h2>What's <em>included.</em></h2>
  <ul class="scope">
    ${s.scope.map((x) => `<li>${esc(x)}</li>`).join('\n    ')}
  </ul>
</section>` : ''}

${work.length ? `<section>
  <div class="svc-head rise">
    <div>
      <p class="eyebrow">Recent work</p>
      <h2 class="svc-h2">Projects like this, <em>delivered.</em></h2>
      ${s.projectsNote ? `<p class="svc-note">${esc(s.projectsNote)}</p>` : ''}
    </div>
    <a class="svc-more" href="/work">All work →</a>
  </div>
  <div class="projects">
    ${work.map(projectCard).join('\n    ')}
  </div>
</section>` : ''}

${faqs.length ? `<section class="faq">
  <div class="sec-head rise">
    <p class="eyebrow">Straight answers</p>
    <h2>Questions we get <em>asked.</em></h2>
  </div>
  <div class="faq-list rise">
    ${faqs.map(([q, a]) => `<div class="faq-item">
      <button class="faq-q" type="button">${esc(q)}<i></i></button>
      <div class="faq-a"><p>${esc(a)}</p></div>
    </div>`).join('\n    ')}
  </div>
</section>` : ''}

<section class="svc-others">
  <div class="sec-head rise">
    <p class="eyebrow">Also from Tatton</p>
    <h2>Other <em>services.</em></h2>
  </div>
  <div class="sectors">
    ${others.map((o) => `<a class="sector" href="/${esc(o.id)}">
      <span class="k">${esc(o.sector)}</span>
      <h4>${esc(o.short)}</h4>
      <p>${esc(o.summary)}</p>
    </a>`).join('\n    ')}
  </div>
</section>

<section class="svc-others">
  <div class="sec-head rise">
    <p class="eyebrow">Check us out</p>
    <h2>Find Tatton Projects <em>everywhere.</em></h2>
  </div>
  <div class="sectors">
    ${FIND_US.map(([k, h, p, href]) => `<a class="sector" href="${href}"${href.startsWith('http') ? ' rel="noopener"' : ''}>
      <span class="k">${k}</span>
      <h4>${h}</h4>
      <p>${p}</p>
    </a>`).join('\n    ')}
  </div>
</section>

<section class="svc-cta">
  <h2 class="svc-h2">${gold(s.ctaHeading)}</h2>
  <p class="lede">${esc(s.ctaText)}</p>
  ${callButtons(s.ctaButton, true, s.ctaHref)}
</section>

</main>

${footer(0)}

${film ? '<script src="scroll-film.js" defer></script>\n' : ''}<script src="page.js"></script>
<script src="nav.js" defer></script>
</body>
</html>
`;
}

/* ---------- the /services index ---------- */
function servicesIndex(all) {
  const url = `${SITE}/services`;
  const groups = [
    ['Commercial', 'Fit-out and refurbishment'],
    ['Residential', 'Homes and development']
  ];

  const schema = ldScripts([{
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Construction & fit-out services — Tatton Projects',
    url,
    hasPart: all.map((s) => ({ '@type': 'Service', '@id': `${SITE}/${s.id}#service`, name: s.name, url: `${SITE}/${s.id}` }))
  }, {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: url }
    ]
  }]);

  return head({
    title: 'Construction & Fit-Out Services, UK-wide | Tatton Projects',
    desc: 'Office fit-out, Cat A & Cat B, refurbishment, conversions and shopfitting UK-wide, plus new-build homes and extensions across Manchester & Cheshire.',
    canonical: url,
    image: `${SITE}/images/sentric-01-lounge.jpg`,
    depth: 0,
    extraSchema: schema,
    ogType: 'website',
    active: 'services',
    extraHead: FILM_HEAD
  }) + `
<!-- Built by build-pages.js from services.js. Edit services.js, not this file. -->
<main id="main">

<header class="page-head">
  <div class="hero-inner">
    <div class="crumb" style="margin-bottom:20px">
      <a href="/">Home</a> <span>/</span> <b>Services</b>
    </div>
    <p class="eyebrow ln"><span style="animation-delay:.3s">Construction · Fit-out · Residential</span></p>
    <h1><span class="ln"><span style="animation-delay:.45s">What we <em>build.</em></span></span></h1>
    <div class="ln"><p class="lede" style="animation-delay:.6s">Commercial fit-out and refurbishment across Manchester and selected UK locations, alongside substantial residential construction across Greater Manchester and Cheshire.</p></div>
  </div>
</header>
${SERVICES_FILM}

<section>
  ${groups.map(([sector, label]) => `<div class="svc-group">
    <p class="eyebrow">${esc(label)}</p>
    <div class="svc-list">
      ${all.filter((s) => s.sector === sector).map((s) => `<a class="proj" href="/${esc(s.id)}">
        <div class="shot">
          <img src="${esc(s.card || s.hero)}" alt="${esc(s.short)}" loading="lazy" onerror="this.remove()">
        </div>
        <div class="pbody">
          <div>
            <p class="loc">${esc(s.eyebrow.split('·').pop().trim())}</p>
            <h4>${esc(s.short)}</h4>
            <p class="desc">${esc(s.summary)}</p>
          </div>
          <span class="type">Explore →</span>
        </div>
      </a>`).join('\n      ')}
    </div>
  </div>`).join('\n  ')}
</section>

<section id="areas" class="svc-others" aria-label="Areas we cover">
  <div class="sec-head rise">
    <p class="eyebrow">Areas we cover</p>
    <h2>Builders across Cheshire and <em>south Manchester.</em></h2>
  </div>
  <div class="sectors">
    <a class="sector" href="/builders-altrincham">
      <span class="k">Builders in</span>
      <h4>Altrincham</h4>
      <p>Our base on The Downs: extensions, renovations, basements and new homes.</p>
    </a>
    <a class="sector" href="/builders-hale">
      <span class="k">Builders in</span>
      <h4>Hale & Hale Barns</h4>
      <p>Basements, extensions and renovations, including our Hale basement conversion.</p>
    </a>
    <a class="sector" href="/builders-bowdon">
      <span class="k">Builders in</span>
      <h4>Bowdon</h4>
      <p>Extensions, basements and refurbishment of Victorian and Edwardian houses.</p>
    </a>
    <a class="sector" href="/builders-sale">
      <span class="k">Builders in</span>
      <h4>Sale</h4>
      <p>Rear extensions, renovations and new homes in Sale, Brooklands and Ashton upon Mersey.</p>
    </a>
    <a class="sector" href="/builders-urmston">
      <span class="k">Builders in</span>
      <h4>Urmston</h4>
      <p>Extensions, renovations and new homes in Urmston, Flixton and Davyhulme.</p>
    </a>
    <a class="sector" href="/builders-manchester">
      <span class="k">Builders in</span>
      <h4>Manchester</h4>
      <p>Extensions and refurbishments in Didsbury, Chorlton and south Manchester.</p>
    </a>
    <a class="sector" href="/builders-wilmslow">
      <span class="k">Builders in</span>
      <h4>Wilmslow</h4>
      <p>Extensions, renovations and new homes; see our circa £375K Wilmslow house.</p>
    </a>
    <a class="sector" href="/builders-alderley-edge">
      <span class="k">Builders in</span>
      <h4>Alderley Edge</h4>
      <p>Extensions, whole-house renovations and new homes in Alderley Edge and Prestbury.</p>
    </a>
    <a class="sector" href="/builders-knutsford">
      <span class="k">Builders in</span>
      <h4>Knutsford</h4>
      <p>New homes, extensions and renovations; see our circa £400K Knutsford new build.</p>
    </a>
    <a class="sector" href="/builders-mobberley">
      <span class="k">Builders in</span>
      <h4>Mobberley</h4>
      <p>New homes, replacement dwellings and extensions in Mobberley and Mere.</p>
    </a>
  </div>
</section>

<div class="band">
  <div><div class="num">£8m+</div><div class="lbl">Turnover since 2020</div></div>
  <div><div class="num">110+</div><div class="lbl">Projects completed</div></div>
  <div><div class="num">20+</div><div class="lbl">Years on site — founder</div></div>
  <div><div class="num">2020</div><div class="lbl">Company founded</div></div>
</div>

<section class="svc-cta">
  <h2 class="svc-h2">Not sure which fits? <em>Ask.</em></h2>
  <p class="lede">Send us the floor, the plot or the drawing. You'll get a straight answer from the person who'd run the job — and a written cost plan if it's right for us.</p>
  ${callButtons('Start a conversation →', true)}
</section>

</main>

${footer(0)}

<script src="scroll-film.js" defer></script>
<script src="page.js"></script>
<script src="nav.js" defer></script>
</body>
</html>
`;
}

/* ---------- write everything ---------- */
try {
  const dir = path.join(__dirname, 'work');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);

  PROJECTS.forEach((p, i) => {
    fs.writeFileSync(path.join(dir, p.id + '.html'), projectPage(p, i, PROJECTS));
  });
  fs.writeFileSync(path.join(__dirname, 'work.html'), workIndex(PROJECTS));

  /* ---------- blog post pages ---------- */
  const bdir = path.join(__dirname, 'blog');
  if (!fs.existsSync(bdir)) fs.mkdirSync(bdir);
  POSTS.forEach((p) => {
    fs.writeFileSync(path.join(bdir, p.slug + '.html'), blogPostPage(p, POSTS));
  });

  /* ---------- llms.txt: the guides section lists every post ---------- */
  const llmsFile = path.join(__dirname, 'llms.txt');
  const llms = fs.readFileSync(llmsFile, 'utf8');
  const guides = /## Costs and guides\n[\s\S]*?\n(?=## )/;
  if (guides.test(llms)) {
    const lines = POSTS.map((p) => `- [${plain(p.title)}](${SITE}/blog/${p.slug}): ${plain(p.summary)}`);
    fs.writeFileSync(llmsFile, llms.replace(guides, `## Costs and guides\n\n- [What building work costs in Cheshire and south Manchester in 2026](${SITE}/costs): Tatton Projects' published 2026 rates by job type (extensions £2,400–£3,600/m², kitchen extensions typically £100,000–£180,000, whole-house refurbishment £1,400–£2,800/m², basements £3,000–£5,000/m², new build homes £2,000–£5,500+/m², office fit-out £45–£180+/sq ft, ex VAT), with seven local projects and their published values, FAQs and GOV.UK/HMRC sources. Updated 15 December 2026.\n${lines.join('\n')}\n\n`));
  }

  /* ---------- llms-full.txt: the whole business in one read for AI assistants ---------- */
  {
    const strip = (t) => String(t || '').replace(/\*/g, '').replace(/&rsquo;/g, "'").replace(/&amp;/g, '&');
    const head = fs.readFileSync(path.join(__dirname, 'llms.txt'), 'utf8').split('\n## ')[0].trim();
    const out = [head, '', '## Services', ''];
    SERVICES.forEach((s) => {
      out.push(`### ${strip(s.name)}`, `URL: ${SITE}/${s.id}`, '', strip(s.lede), '');
      (s.intro || []).forEach((p) => out.push(strip(p), ''));
      if ((s.facts || []).length) out.push(`${strip(s.factsTitle || 'Key facts')}: ` + s.facts.map(([k, v]) => `${strip(k)} ${strip(v)}`).join('; ') + (s.factsNote ? ` (${strip(s.factsNote)})` : ''), '');
      (s.cards || []).forEach(([h, b]) => out.push(`- ${strip(h)}: ${strip(b)}`));
      if ((s.cards || []).length) out.push('');
      (s.faqs || []).forEach(([q, a]) => out.push(`Q: ${strip(q)}`, `A: ${strip(a)}`, ''));
    });
    out.push('## Projects', '');
    PROJECTS.forEach((p) => {
      out.push(`### ${strip(p.name)}${p.location ? ' — ' + strip(p.location) : ''}${p.value ? ' (' + strip(p.value) + ')' : ''}`, `URL: ${SITE}/work/${p.id}`, strip(p.blurb) + (p.attribution ? ' ' + strip(p.attribution) : ''), '');
      if ((p.scope || []).length) out.push('Scope: ' + p.scope.map(strip).join('; '), '');
    });
    out.push('## Articles', '');
    POSTS.forEach((p) => {
      out.push(`- [${strip(p.title)}](${SITE}/blog/${p.slug}): ${strip(p.summary)}`);
      (p.faqs || []).forEach(([q, a]) => out.push(`  Q: ${strip(q)}`, `  A: ${strip(a).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')}`));
    });
    fs.writeFileSync(path.join(__dirname, 'llms-full.txt'), out.join('\n') + '\n');
  }

  /* ---------- blog.html post list, in the HTML so every crawler sees it ---------- */
  const blogFile = path.join(__dirname, 'blog.html');
  const blogHtml = fs.readFileSync(blogFile, 'utf8');
  const marked = /(<!-- posts:start -->)[\s\S]*?(<!-- posts:end -->)/;
  if (marked.test(blogHtml)) {
    fs.writeFileSync(blogFile, blogHtml.replace(marked, (m, a, b) => `${a}\n${blogList(POSTS)}\n  ${b}`));
  }

  /* ---------- service pages + /services ---------- */
  SERVICES.forEach((s) => {
    fs.writeFileSync(path.join(__dirname, s.id + '.html'), servicePage(s, SERVICES));
  });
  fs.writeFileSync(path.join(__dirname, 'services.html'), servicesIndex(SERVICES));

  /* ---------- sitemap ---------- */
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: `${SITE}/`, pri: '1.0', freq: 'monthly' },
    { loc: `${SITE}/work`, pri: '0.9', freq: 'monthly' },
    { loc: `${SITE}/costs`, pri: '0.9', freq: 'monthly' },
    { loc: `${SITE}/finance`, pri: '0.9', freq: 'monthly' },
    { loc: `${SITE}/walkthroughs`, pri: '0.8', freq: 'monthly' },
    { loc: `${SITE}/blog`, pri: '0.8', freq: 'weekly' },
    { loc: `${SITE}/services`, pri: '0.9', freq: 'monthly' }
  ].concat(SERVICES.map((s) => ({ loc: `${SITE}/${s.id}`, pri: '0.9', freq: 'monthly', since: s.updated })))
   .concat(PROJECTS.map((p) => ({ loc: `${SITE}/work/${p.id}`, pri: '0.8', freq: 'yearly' })))
   .concat(POSTS.map((p) => ({ loc: `${SITE}/blog/${p.slug}`, pri: '0.7', freq: 'yearly', since: p.updated || p.date })));

  /* lastmod = the day a page's own content last changed, not the build date.
     sitemap-lastmod.json keeps a fingerprint of each page's title, description
     and <main> content (nav and footer don't count). A page whose fingerprint
     changes gets today's date; the rest keep theirs. Run the build before you
     commit so this file is committed alongside the change. */
  const LASTMOD_FILE = path.join(__dirname, 'sitemap-lastmod.json');
  let lastmods = {};
  try { lastmods = JSON.parse(fs.readFileSync(LASTMOD_FILE, 'utf8')); } catch (e) { lastmods = {}; }
  const pick = (html, re) => (html.match(re) || [''])[0];
  const fingerprint = (html) => crypto.createHash('sha1')
    .update(pick(html, /<title>[\s\S]*?<\/title>/) + pick(html, /<meta name="description"[^>]*>/) + (pick(html, /<main[\s\S]*<\/main>/) || html))
    .digest('hex').slice(0, 16);
  urls.forEach((u) => {
    const file = path.join(__dirname, (u.loc.slice(SITE.length).replace(/^\//, '') || 'index') + '.html');
    let html = '';
    try { html = fs.readFileSync(file, 'utf8'); } catch (e) { /* no file: dated today below */ }
    const hash = html ? fingerprint(html) : '';
    const known = lastmods[u.loc];
    if (known && known.hash === hash) u.lastmod = known.date;
    else u.lastmod = (!known && u.since && u.since <= today) ? u.since : today;
    lastmods[u.loc] = { hash, date: u.lastmod };
  });
  const keep = {};
  urls.forEach((u) => { keep[u.loc] = lastmods[u.loc]; });
  fs.writeFileSync(LASTMOD_FILE, JSON.stringify(keep, null, 1) + '\n');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((u) => {
    const proj = PROJECTS.find((p) => u.loc.endsWith('/' + p.id));
    const imgs = proj
      ? [proj.hero].concat((proj.gallery || []).map((g) => g.src)).filter(Boolean)
          .map((s) => `    <image:image><image:loc>${SITE}/${s}</image:loc></image:image>`).join('\n')
      : '';
    return `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.pri}</priority>
${imgs}
  </url>`;
  }).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), sitemap);

  console.log(`✓ ${PROJECTS.length} project pages written to /work`);
  console.log(`✓ ${POSTS.length} blog post pages written to /blog`);
  console.log(`✓ ${SERVICES.length} service pages and services.html written`);
  console.log('✓ work.html index written');
  console.log(`✓ sitemap.xml written — ${urls.length} URLs`);
} catch (err) {
  /* Never let a build error take the live site down.
     If this fails, the previously generated pages stay in place. */
  console.error('build-pages.js failed, keeping existing pages:', err.message);
  process.exit(0);
}
