{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

$('#year').textContent = Math.max(2026, new Date().getFullYear());

// ---------- contact details ----------
$$('[data-mail]').forEach(a => { a.href = 'mailto:' + SITE.email; a.innerHTML = esc(SITE.email).replace('@', '<wbr>@'); });
$$('[data-mail-row]').forEach(a => { a.href = 'mailto:' + SITE.email; });
$$('[data-mail-text]').forEach(e => { e.innerHTML = esc(SITE.email).replace('@', '<wbr>@'); });
if (SITE.emailAlso) { const r = $('#also-row'); r.hidden = false; r.href = 'mailto:' + SITE.emailAlso; $('span', r).innerHTML = esc(SITE.emailAlso).replace('@', '<wbr>@'); }
if (SITE.phone) { const r = $('#phone-row'); r.hidden = false; r.href = 'tel:' + SITE.phone.replace(/[^\d+]/g, ''); $('span', r).textContent = SITE.phone; }

// ---------- shows ----------
const status = s => { const n = Date.now(); return n > Date.parse(s.end) ? 'Past show' : n >= Date.parse(s.start) ? 'On now' : 'Upcoming'; };
const soon = s => {                       // whole days on the visitor's calendar
  if (status(s) !== 'Upcoming') return status(s);
  const day = t => { const d = new Date(t); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5; };
  const n = day(s.start) - day(Date.now()); return n <= 0 ? 'Today' : n === 1 ? 'Tomorrow' : `In ${n} days`;
};
const stamp = t => new Date(t).toISOString().replace(/[-:]|\.\d+/g, '');
const calendar = s => 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Sideways Seven at ' + s.venue) + '&dates=' + stamp(s.start) + '/' + stamp(s.end) + '&location=' + encodeURIComponent(s.address);
const map = s => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.venue + ', ' + s.address);

const next = SITE.shows.filter(s => status(s) !== 'Past show'), ended = SITE.shows.filter(s => status(s) === 'Past show');
const later = SITE.later.filter(s => Date.now() < Date.parse(s.date + 'T23:59:00-07:00'));
const allDay = s => { const a = s.date.replace(/-/g, ''), b = new Date(Date.parse(s.date + 'T00:00:00Z') + 864e5).toISOString().slice(0, 10).replace(/-/g, ''); return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Sideways Seven at ' + s.venue) + `&dates=${s.start ? s.start + '/' + s.end : a + '/' + b}`; };
const laterList = !later.length ? '' : `<div class="later"${next.length ? '' : ' style="margin-top:0"'}>${next.length ? '<h3>Later in 2027</h3>' : ''}<ul>${later.map(s => `<li><b>${new Date(s.date + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' })}</b><span class="vn"><span>${esc(s.venue)}${s.town ? ', ' + esc(s.town) : ''}${s.time ? ', ' + esc(s.time) : ''}</span>${s.logo ? `<img src="${esc(s.logo)}" alt="" width="${s.logoW}" height="${s.logoH}" loading="lazy">` : ''}</span>${s.private ? '<em>Private party</em>' : `<a target="_blank" rel="noopener" href="${esc(allDay(s))}" aria-label="Save ${esc(s.venue)} to Google Calendar">Save the date</a>`}</li>`).join('')}</ul><p>The rest of the times are on the way.</p></div>`;
$$('[data-gigs]').forEach(box => {
  const h = box.closest('[data-view]').dataset.view === 'home' ? 'h3' : 'h2';
  box.innerHTML = next.map(s => `<div class="gig">
    <div class="n ${esc(s.dayClass)}" aria-hidden="true">${esc(s.day)}</div>
    <div style="display:grid;gap:8px"><p class="when">${esc(s.date)}, ${esc(s.time)}<span class="soon">${soon(s)}</span></p><${h} style="font-size:clamp(28px,3.2vw,42px)">${esc(s.venue)}</${h}><p>${esc(s.address)}</p>${s.note ? `<p style="font-weight:750">${esc(s.note)}</p>` : ''}</div>
    <div class="side">${s.logo ? `<img class="vl${s.logoPlate ? ' plate' : ''}" src="${esc(s.logo)}" alt="${esc(s.logoAlt)}" width="${s.logoW}" height="${s.logoH}" loading="lazy">` : ''}<a class="btn go" href="#${esc(s.id)}" aria-label="Show details for ${esc(s.venue)}">Show details</a></div></div>`).join('') || (later.length ? '' : '<p style="font-size:20px">New dates are on the way. Follow us on <a href="https://www.instagram.com/sidewaysseven.band/" target="_blank" rel="noopener">Instagram</a> or <a href="https://www.facebook.com/SidewaysSevenBand" target="_blank" rel="noopener">Facebook</a> to hear first.</p>');
  box.innerHTML += laterList;
});


// One small month for every month that has an upcoming show.
$('#months').innerHTML = [...new Set([...next.map(s => s.start.slice(0, 7)), ...later.map(s => s.date.slice(0, 7))])].sort().map(m => {
  const [y, mo] = m.split('-').map(Number), lead = new Date(y, mo - 1, 1).getDay(), days = new Date(y, mo, 0).getDate();
  const cells = Array(lead).fill('<td></td>');
  for (let i = 1; i <= days; i++) {
    const on = next.filter(s => s.start.slice(0, 10) === `${m}-${String(i).padStart(2, '0')}`);
    const lt = later.find(s => s.date === `${m}-${String(i).padStart(2, '0')}`);
    cells.push(lt && lt.private && !on.length ? `<td><a href="#shows" aria-label="${esc(lt.venue)}, private party">${i}</a></td>` : lt && !on.length ? `<td><a href="${esc(allDay(lt))}" target="_blank" rel="noopener" aria-label="${esc(lt.venue)}, save the date">${i}</a></td>` : on.length ? `<td><a href="#${esc(on[0].id)}" aria-label="${esc(on.map(s => `${s.date}: ${s.venue}, ${s.time}`).join('; '))}">${i}</a></td>` : `<td>${i}</td>`);
  }
  while (cells.length % 7) cells.push('<td></td>');
  const rows = []; while (cells.length) rows.push('<tr>' + cells.splice(0, 7).join('') + '</tr>');
  return `<table><caption>${new Date(y, mo - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</caption><thead><tr>${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => `<th scope="col">${d}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
}).join('');
$('#months').hidden = !next.length && !later.length;

// ---------- questions ----------
$('#faq-list').innerHTML = SITE.faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}${f.link ? ` <a href="${esc(f.link[1])}">${esc(f.link[0])}</a>` : ''}</p></details>`).join('');

$('#shows-title').textContent = ended.length ? 'Upcoming shows' : SITE.showsTitle;
$('.next').innerHTML = [...next.map(s => [s.id, s.date, `${s.venue}, ${s.time}`]), ...later.filter(s => !s.private).map(s => ['shows', new Date(s.date + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' }), s.venue + (s.town ? ', ' + s.town : '')])].slice(0, 2).map(([id, d, t]) => `<li><a href="#${esc(id)}"><b>${esc(d)}</b>${esc(t)}</a></li>`).join('');

$('#show-pages').innerHTML = SITE.shows.map(s => {
  const o = next.find(x => x !== s && Math.abs(Date.parse(x.start) - Date.parse(s.start)) < 3 * 864e5);
  return `<section data-view="${esc(s.id)}" data-nav="shows" data-title="${esc(s.venue)}"><div class="band"><div class="wrap show">
    <img src="${esc(s.poster)}" alt="${esc(s.posterAlt)}" loading="lazy" style="width:100%;height:auto">
    <div><p style="margin-bottom:18px"><a href="#shows">All shows</a></p>
      <h1 tabindex="-1" style="font-size:clamp(38px,5vw,68px)">${esc(s.venue)}</h1>
      <dl><dt>Status</dt><dd>${status(s)}${status(s) === 'Upcoming' ? ', ' + soon(s).toLowerCase() : ''}</dd><dt>Date</dt><dd>${esc(s.date)}</dd><dt>Time</dt><dd>${esc(s.time)}</dd><dt>Where</dt><dd>${esc(s.venue)}<br>${esc(s.address)}</dd>${s.note ? `<dt>Occasion</dt><dd>${esc(s.note)}</dd>` : ''}<dt>Playing</dt><dd>Sideways Seven, country and rock</dd><dt>Tickets</dt><dd>${esc(s.tickets || 'Check with the venue for cover and table reservations.')}</dd></dl>
      <div class="row"><a class="btn" target="_blank" rel="noopener" href="${esc(map(s))}">Get directions</a>${status(s) === 'Past show' ? '' : `<a class="btn line" target="_blank" rel="noopener" href="${esc(calendar(s))}">Google Calendar</a>${s.ics ? `<a class="btn line" href="${esc(s.ics)}">iPhone or Outlook calendar</a>` : ''}`}<button class="btn line" type="button" data-copy="${esc(s.id)}">Send to a friend</button></div><p role="status" class="copied" style="font-weight:700;margin-top:14px"></p>
      ${o ? `<p style="margin-top:36px">Also that weekend: <a href="#${esc(o.id)}">${esc(o.venue)}, ${esc(o.date)}</a></p>` : ''}
    </div></div></div></section>`;
}).join('');

$$('[data-copy]').forEach(b => b.onclick = async () => {
  const s = SITE.shows.find(x => x.id === b.dataset.copy), say = $('.copied', b.closest('.show'));
  const text = `Sideways Seven\n${s.date}, ${s.time}\n${s.venue}\n${s.address}`, url = location.href.split(/[?#]/)[0] + '#' + s.id;
  if (navigator.share) { try { await navigator.share({ text, url }); return; } catch (x) { if (x.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text + '\n' + url); say.textContent = 'Copied. Paste it into a text.'; }
  catch { say.textContent = 'This browser blocked copying. Take a screenshot instead.'; }
});

// ---------- hear the band ----------
const PLAY = '<path d="M5 2v20l16-10z"/>', PAUSE = '<path d="M4 2h6v20H4zM14 2h6v20h-6z"/>', icon = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
$$('[data-listen]').forEach(box => {
  box.innerHTML = `<div class="wrap"><h2>Hear the band</h2><ul>${SITE.tracks.map((t, i) => `<li><button type="button" data-track="${i}">${icon(PLAY)}<b>${esc(t.title)}${t.credit ? `<small>${esc(t.credit)}</small>` : ''}</b><span><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>${esc(t.length)}</span></button></li>`).join('')}</ul>
    <h3>Watch the band</h3><div class="vids">${SITE.videos.map(v => `<figure><video controls playsinline preload="none" poster="${esc(v.poster)}" aria-label="${esc(v.title)}"><source src="${esc(v.src)}" type="video/mp4">Your browser can’t play this video. <a href="${esc(v.src)}">Open it here</a>.</video><figcaption><b>${esc(v.title)}</b>${esc(v.about)}</figcaption></figure>`).join('')}</div><p>Follow the band on <a href="https://www.instagram.com/sidewaysseven.band/" target="_blank" rel="noopener">Instagram</a> and <a href="https://www.facebook.com/SidewaysSevenBand" target="_blank" rel="noopener">Facebook</a></p></div>`;
});
if (SITE.tracks.length) {
  const au = new Audio(), bar = $('#now'); let cur = -1; au.preload = 'none';
  // one thing plays at a time
  const vids = $$('.vids video'); vids.forEach(v => v.addEventListener('play', () => { au.pause(); vids.forEach(o => o !== v && o.pause()); }));
  au.addEventListener('play', () => vids.forEach(v => v.pause()));
  const paint = () => {
    const on = !au.paused && !au.ended;
    $$('[data-track]').forEach(b => { const me = on && +b.dataset.track === cur; $('svg', b).innerHTML = me ? PAUSE : PLAY; b.setAttribute("aria-pressed", me); });
    if (cur >= 0) { $('#now-play').innerHTML = icon(on ? PAUSE : PLAY); $('#now-play').setAttribute('aria-label', on ? 'Pause' : 'Play'); $('#now b').textContent = SITE.tracks[cur].title; }
  };
  const play = i => {
    if (i === cur && !au.paused) return au.pause();
    if (i !== cur) { cur = i; au.src = SITE.tracks[i].src; }
    bar.hidden = false; document.body.classList.add('playing'); paint();
    au.play().catch(e => { if (e.name !== 'AbortError') $('#now b').textContent = 'This recording didn’t load. Try again in a moment.'; });
  };
  $$('[data-track]').forEach(b => b.onclick = () => play(+b.dataset.track));
  $('#now-play').onclick = () => play(cur);
  $('#now-close').onclick = () => { au.pause(); bar.hidden = true; document.body.classList.remove('playing'); };
  for (const e of ['play', 'pause', 'ended']) au.addEventListener(e, paint);
  au.addEventListener('timeupdate', () => { $('#now i').style.transform = `scaleX(${au.duration ? au.currentTime / au.duration : 0})`; });
} else $$('.hero-play').forEach(b => { b.hidden = true; });

// ---------- merch ----------
const money = n => '$' + (n % 1 ? n.toFixed(2) : n), live = m => m.price > 0 && /^https:\/\//.test(SITE.checkout || '');
$('#merch-note').textContent = SITE.merch.some(live) ? 'Pick your size, add it to the cart and check out here, or grab something at the next show.' : 'The tee the band wears on stage, plus a first look at new designs. These are samples for now. Put the ones you’d wear in your cart and send us your picks, so we know what to make first.';
$('#goods').innerHTML = SITE.merch.map(m => `<article><img src="img/merch-${esc(m.id)}.webp?v=56" alt="${esc(m.name)}: ${esc(m.about)}" width="900" height="900" loading="lazy">
  <h2>${esc(m.name)}</h2><p>${esc(m.about)}</p><p class="tag">${live(m) ? money(m.price) : esc(m.tag || 'Sample design')}</p>
  ${m.options ? `<div class="f"><label for="opt-${esc(m.id)}">${esc(m.pick)}</label><select id="opt-${esc(m.id)}" aria-describedby="e-opt-${esc(m.id)}"><option value="">Choose one</option>${m.options.map(o => `<option>${esc(o)}</option>`).join('')}</select><div class="err" id="e-opt-${esc(m.id)}"></div></div>` : ''}
  <button class="btn" type="button" data-add="${esc(m.id)}" aria-label="Add to cart: ${esc(m.name)}">Add to cart</button><a class="go-cart" href="#cart" hidden>View cart</a></article>`).join('');

// ---------- cart: kept on this phone or computer until it is sent ----------
const piece = id => SITE.merch.find(m => m.id === id);
let bag = (() => { try { return JSON.parse(localStorage.getItem('s7cart') || '[]').filter(x => { const m = piece(x.id); return m && (m.options ? m.options.includes(x.opt) : !x.opt) && x.q >= 1 && x.q <= 10; }); } catch { return []; } })();
const lineText = x => `${x.q} × ${piece(x.id).name}${x.opt ? ', ' + x.opt : ''}`;
function paintBag(say) {
  try { localStorage.setItem('s7cart', JSON.stringify(bag)); } catch {}
  const n = bag.reduce((t, x) => t + x.q, 0), pay = bag.filter(x => live(piece(x.id))), ask = bag.filter(x => !live(piece(x.id))), top = $('.bagbtn');
  top.hidden = !n; $('b', top).textContent = n; top.setAttribute('aria-label', `Cart, ${n} ${n === 1 ? 'item' : 'items'}`);
  $('#bag-empty').hidden = !!n || !$('#m-outcome').hidden; $('#bag-full').hidden = !n; $('#want-band').hidden = !ask.length; $('#pay').hidden = !pay.length;
  $('#total').textContent = money(pay.reduce((t, x) => t + x.q * piece(x.id).price, 0));
  $('#bag').innerHTML = bag.map((x, i) => { const m = piece(x.id), full = esc(m.name + (x.opt ? ', ' + x.opt : '')); return `<li><img src="img/merch-${esc(m.id)}.webp?v=56" alt="" width="900" height="900"><div><b>${esc(m.name)}</b>${x.opt ? `<span>${esc(m.pick)}: ${esc(x.opt)}</span>` : ''}<span>${live(m) ? money(m.price) + ' each' : 'Sample design'}</span></div><div class="step"><button type="button" data-q="-1" data-i="${i}" aria-label="One less: ${full}">−</button><output>${x.q}</output><button type="button" data-q="1" data-i="${i}" aria-label="One more: ${full}"${x.q >= 10 ? ' disabled' : ''}>+</button></div><button type="button" class="drop" data-drop="${i}" aria-label="Remove ${full}">Remove</button></li>`; }).join('');
  if (say) $('#bag-said').textContent = say;
}
$('#bag').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const i = +(b.dataset.i ?? b.dataset.drop), x = bag[i], was = lineText(x);
  if (b.dataset.drop !== undefined || x.q + +b.dataset.q < 1) { bag.splice(i, 1); paintBag('Removed ' + was); ($$('#bag .drop')[Math.min(i, bag.length - 1)] || $('#bag-empty a')).focus(); return; }
  x.q += +b.dataset.q; paintBag(lineText(x)); const f = $(`#bag [data-i="${i}"][data-q="${b.dataset.q}"]`); (f.disabled ? $(`#bag [data-i="${i}"][data-q="-1"]`) : f).focus();
});
$$('[data-add]').forEach(b => b.onclick = () => {
  const m = piece(b.dataset.add), sel = $('#opt-' + m.id), opt = sel ? sel.value : '', err = $('#e-opt-' + m.id);
  if (sel) { err.textContent = opt ? '' : m.pick === 'Size' ? 'Pick a size first.' : 'Pick a style first.'; opt ? sel.removeAttribute('aria-invalid') : sel.setAttribute('aria-invalid', 'true'); if (!opt) return sel.focus(); }
  const x = bag.find(y => y.id === m.id && y.opt === opt); x ? x.q = Math.min(10, x.q + 1) : bag.push({ id: m.id, opt, q: 1 });
  $('#m-outcome').hidden = true; $('#want').hidden = false; paintBag(); S7.track('add_to_cart', { item: m.id });
  b.textContent = 'Added'; clearTimeout(b.t); b.t = setTimeout(() => { b.textContent = 'Add another'; }, 1400); b.nextElementSibling.hidden = false;
});
$$('#goods select').forEach(s => s.onchange = () => { if (s.value) { $('#e-' + s.id).textContent = ''; s.removeAttribute('aria-invalid'); } });
$('#pay-go').onclick = async () => {
  const b = $('#pay-go'); b.disabled = true; b.textContent = 'Opening checkout…'; $('#pay-err').textContent = '';
  try {
    const r = await fetch(SITE.checkout, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: bag.filter(x => live(piece(x.id))).map(x => ({ id: x.id, option: x.opt, quantity: x.q })) }) });
    const { url } = await r.json(); if (!r.ok || !/^https:\/\//.test(url)) throw 0; location.href = url;
  } catch { $('#pay-err').textContent = 'Checkout didn’t open, and you haven’t been charged. Try again in a minute, or email us.'; b.disabled = false; b.textContent = 'Check out'; }
};
addEventListener('pageshow', e => { if (e.persisted) { const b = $('#pay-go'); b.disabled = false; b.textContent = 'Check out'; } });
addEventListener('hashchange', () => { if (location.hash !== '#cart') { $('#m-outcome').hidden = true; } });

// ---------- posters and photos ----------
const big = $('#big');
if (SITE.posters.length) {
  $('#posters').innerHTML = '<h2 style="margin-top:72px">Posters</h2><div class="posters">' + SITE.posters.map((p, i) => `<button type="button" data-i="${i}" aria-label="Enlarge: ${esc(p.alt)}"><img src="${esc(p.src)}" alt="" width="1080" height="1440" loading="lazy"></button>`).join('') + '</div>';
}
if (SITE.gallery.length) {
  $('#gallery').hidden = false;
  $('.shots').innerHTML = SITE.gallery.map((p, i) => `<button type="button" data-i="${i}"${p.wide ? ' class="wide"' : ''} aria-label="Enlarge: ${esc(p.alt)}"><img src="${esc(p.src)}" alt="" loading="lazy"></button>`).join('');
}
for (const [sel, list] of [['#posters button', SITE.posters], ['.shots button', SITE.gallery]])
  $$(sel).forEach(b => b.onclick = () => { const p = list[b.dataset.i], im = $('img', big); im.src = p.src; im.alt = p.alt; big.showModal(); });
big.onclick = e => { if (e.target === big) big.close(); };

const songs = SITE.songs.trim().split('\n').map(l => { const [t, a = ''] = l.split('|').map(x => x.trim()); return { t, a, k: t.normalize('NFD').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase().slice(0, 60).padEnd(3, '-') }; });
$('#song-list').innerHTML = songs.map(s => `<li><b>${esc(s.t)}</b>${esc(s.a)}</li>`).join('');

// ---------- song votes: anonymous totals kept by Abacus, a free counter (30 calls per 10 seconds, so calls queue) ----------
if (SITE.voteSpace) {
  const base = 'https://abacus.jasoncameron.dev/', space = SITE.voteSpace + (location.search === '?votetest' ? '.test' : ''), line = [], sent = []; let busy = false;
  const mine = (() => { try { return new Set(JSON.parse(localStorage.getItem('s7votes') || '[]')); } catch { return new Set(); } })();
  const keep = () => { try { localStorage.setItem('s7votes', JSON.stringify([...mine])); } catch {} };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function run() {
    if (busy) return; busy = true;
    while (line.length) {
      while (sent.length && Date.now() - sent[0] > 10500) sent.shift();
      if (sent.length >= 26) { await wait(300); continue; }
      const c = line.shift(); sent.push(Date.now());
      const again = why => { if (c.tries++ < (why === 429 ? 12 : c.vote ? 6 : 3)) setTimeout(() => { line[c.vote ? 'unshift' : 'push'](c); run(); }, 4000 + Math.random() * 6000); else c.no(why); };
      fetch(base + c.path).then(r => r.status === 429 ? again(429) : r.ok ? r.json().then(c.ok) : c.no(r.status)).catch(again);
    }
    busy = false;
  }
  const call = (path, first) => new Promise((ok, no) => { line[first ? 'unshift' : 'push']({ path, ok, no, tries: 0, vote: first }); run(); });
  const paint = s => { const b = s.b, v = mine.has(s.k); b.setAttribute('aria-pressed', v); b.disabled = v; b.textContent = v ? (s.n ? `Voted: ${s.n}` : 'Voted') : s.n ? `Vote: ${s.n}` : 'Vote'; b.setAttribute('aria-label', `${v ? 'You voted for' : 'Vote for'} ${s.t}${s.n ? `, ${s.n} ${s.n === 1 ? 'vote' : 'votes'}` : ''}`); };
  let counted = 0;
  const top = () => {
    const t = songs.filter(s => s.n).sort((x, y) => y.n - x.n || x.t.localeCompare(y.t)).slice(0, 7);
    $('#wanted-note').textContent = counted < songs.length ? 'Counting the votes…' : t.length ? '' : 'No votes yet. Be the first.';
    $('#wanted-list').innerHTML = counted < songs.length ? '' : t.map(s => `<li>${esc(s.t)}<span>${s.n} ${s.n === 1 ? 'vote' : 'votes'}</span></li>`).join('');
  };
  const start = async () => {
    let old = {}; try { old = JSON.parse(localStorage.getItem('s7totals') || '{}'); } catch {}
    const fresh = old.space === space && Date.now() - old.at < 6e5;
    const read = s => (fresh && s !== songs[0] ? Promise.resolve({ value: old.n[s.k] || 0 }) : call(`info/${space}/${s.k}`)).then(r => { s.n = Math.max(s.n || 0, r.value > 0 ? r.value : 0); });
    try { await read(songs[0]); } catch { return; }          // counter unreachable: the page stays a plain song list
    $$('#song-list li').forEach((li, i) => {
      const s = songs[i], b = s.b = document.createElement('button'); b.type = 'button'; b.className = 'voteup'; li.append(b); paint(s);
      b.onclick = async () => {
        if (mine.has(s.k)) return; mine.add(s.k); s.n = (s.n || 0) + 1; paint(s); if (counted >= songs.length) top();
        try { s.n = (await call(`hit/${space}/${s.k}`, true)).value; keep(); paint(s); top(); }
        catch { mine.delete(s.k); s.n--; paint(s); b.textContent = 'Try again'; }
      };
    });
    $('#song-list').parentElement.classList.add('voting'); $('#vote-line').hidden = false; $('#wanted').hidden = false; counted = 1; top();
    songs.slice(1).forEach(s => read(s).catch(() => {}).finally(() => { counted++; paint(s); if (counted === songs.length) { top(); if (!fresh) try { localStorage.setItem('s7totals', JSON.stringify({ space, at: Date.now(), n: Object.fromEntries(songs.filter(x => x.n).map(x => [x.k, x.n])) })); } catch {} } }));
  };
  const eye = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { eye.disconnect(); start(); } }); eye.observe($('#song-list'));
}
$('#suggest').addEventListener('submit', e => {
  e.preventDefault(); const v = $('#g-song').value.trim(); $('#e-g-song').textContent = v ? '' : 'Type a song first.';
  if (!v) { $('#g-song').focus(); return; }
  location.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Song suggestion: ' + v)}&body=${encodeURIComponent('I’d like to hear you play: ' + v)}`;
});

// ---------- lineup and past shows ----------
$('#crew-band').hidden = !SITE.members.length;
$('#crew').innerHTML = SITE.members.map(m => `<li><b>${esc(m.name)}</b><span>${esc(m.role)}</span></li>`).join('');
const played = [...ended.reverse().map(s => ({ when: new Date(s.start).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/Denver' }), venue: s.venue, town: s.address })), ...SITE.past];
if (played.length) $('#recent').innerHTML = `<h2 style="margin-top:72px">${esc(ended.length ? 'Where we’ve played' : SITE.pastTitle)}</h2><ul class="past">${played.map(p => `<li><span class="on-day">${esc(p.when)}</span><span><b>${esc(p.venue)}</b>${esc(p.town)}</span></li>`).join('')}</ul><p style="margin-top:24px">${esc(SITE.pastNote)}</p>`;

// ---------- event details for Google ----------
const ld = document.createElement('script'); ld.type = 'application/ld+json';
ld.textContent = JSON.stringify(SITE.shows.map(s => ({ '@context': 'https://schema.org', '@type': 'MusicEvent', name: 'Sideways Seven at ' + s.venue, startDate: s.start, endDate: s.end, eventStatus: 'https://schema.org/EventScheduled', image: new URL(s.poster, document.baseURI).href, performer: { '@type': 'MusicGroup', name: 'Sideways Seven', sameAs: 'https://www.facebook.com/SidewaysSevenBand' }, location: { '@type': 'Place', name: s.venue, address: s.address } }))).replace(/</g, '\\u003c');
document.head.append(ld);

// ---------- pages (each has its own link, such as #booking) ----------
const views = $$('[data-view]'), nav = $('#nav'), menu = $('#menu');
const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.textContent = 'Menu'; };
const homeTitle = document.title, spots = {}; let at = null, tapped = false;
history.scrollRestoration = 'manual';
addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) tapped = true; }, true);
addEventListener('scroll', () => { if (at) spots[at] = scrollY; }, { passive: true });
function show(first) {
  const id = location.hash.slice(1);
  if (id === 'main') { $('#main').focus(); return; }
  const v = views.find(x => x.dataset.view === id) || views[0];
  const back = !first && !tapped; tapped = false;
  const swap = () => {
  views.forEach(x => x.classList.toggle('on', x === v));
  document.title = v === views[0] ? homeTitle : v.dataset.title + ' | Sideways Seven';
  const cur = v.dataset.nav || v.dataset.view;
  $$('a', nav).forEach(a => a.getAttribute('href') === '#' + cur ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  closeMenu();
  at = null;
  if (!first) { scrollTo(0, back && spots[v.dataset.view] || 0); const h = $('h1[tabindex]', v); h && h.focus({ preventScroll: true }); }
  at = v.dataset.view;
  };
  // a quick fade where the browser can do it
  if (first || v.classList.contains('on') || !document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches) return swap();
  const t = document.startViewTransition(swap); t.ready.catch(() => {}); t.finished.catch(() => {});
}
addEventListener('hashchange', () => show());
menu.onclick = () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; };
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
show(true);

// ---------- "What are you planning?" fills in the event type ----------
$('#kinds').innerHTML = $$('#type option').filter(o => o.value).map(o => `<li><a href="#booking">${esc(o.value)}</a></li>`).join('');
$$('#kinds a').forEach(a => a.onclick = () => { const t = $('#type'); t.value = a.textContent; for (const x of ['input', 'change']) t.dispatchEvent(new Event(x, { bubbles: true })); });

// ---------- booking form ----------
const form = $('#book'), out = $('#outcome'), btn = $('#submit');
const direct = /^https:\/\/formspree\.io\/f\/\w+$/.test(SITE.formEndpoint || ''), sends = direct || SITE.formMode === 'netlify';
if (!sends) $$('[data-how]').forEach(p => { p.textContent = 'Next, your email opens with the message written. Press send there and it’s on its way.'; });
btn.textContent = sends ? 'Send inquiry' : 'Prepare my inquiry';
const d = new Date(), today = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
$('#date').min = today;

const rules = {
  name: v => v ? '' : 'Enter your name.',
  email: v => !v ? 'Enter your email.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Check the email. It should look like name@example.com.',
  phone: v => !v ? 'Enter a phone number.' : v.replace(/\D/g, '').length >= 10 ? '' : 'Enter all 10 digits, with area code.',
  type: v => v ? '' : 'Choose the type of event.',
  date: v => !v ? 'Pick a date. A best guess is fine.' : v < today ? 'Pick a date that hasn’t passed.' : '',
  place: v => v ? '' : 'Enter a venue, address or town.',
  crowd: v => !v || +v >= 1 ? '' : 'Enter a number of people, or leave it blank.'
};
const check = id => {
  const e = $('#' + id), bad = e.validity.badInput, m = bad ? (id === 'date' ? 'Enter the full date.' : 'Enter a number.') : rules[id](e.value.trim());
  $('#e-' + id).textContent = m; m ? e.setAttribute('aria-invalid', 'true') : e.removeAttribute('aria-invalid'); return !m;
};
Object.keys(rules).forEach(id => {
  const e = $('#' + id);
  e.addEventListener('blur', () => { if (e.value) check(id); });
  e.addEventListener('input', () => { if (e.hasAttribute('aria-invalid')) check(id); });
});

const labels = { name: 'Name', email: 'Email', phone: 'Phone', type: 'Event', date: 'Preferred date', act: 'Artist', place: 'Location', crowd: 'Expected attendance', budget: 'Estimated budget', notes: 'Notes' };
const niceDate = v => new Date(v + 'T12:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
const message = () => Object.entries(labels).map(([id, l]) => { const v = $('#' + id).value.trim(); return v && `${l}: ${id === 'date' ? niceDate(v) : v}`; }).concat(S7.from && 'Came from: ' + S7.from).filter(Boolean).join('\n');

function reveal(f, box, html) { f.hidden = true; box.innerHTML = html; box.hidden = false; box.focus({ preventScroll: true }); box.scrollIntoView({ block: 'center' }); }

// Nothing has been sent at this point, and the page says so.
function byEmail(f, box, subject, text, note) {
  reveal(f, box, `<h2>One step left: send it</h2><p>${esc(note)} Email it to <b style="overflow-wrap:anywhere">${esc(SITE.email)}</b>${SITE.emailAlso ? ` with a copy to <b style="overflow-wrap:anywhere">${esc(SITE.emailAlso)}</b>` : ''}.</p>
    <div class="row"><a class="btn" data-a="gmail" target="_blank" rel="noopener">Open in Gmail</a><a class="btn line" data-a="mail">Use another email app</a><button class="btn line" type="button" data-a="copy">Copy the message</button><button class="btn line" type="button" data-a="edit">Edit</button></div>
    <p role="status" style="font-weight:700" data-a="said" hidden></p><pre></pre>`);
  const at = n => $(`[data-a=${n}]`, box);
  $('pre', box).textContent = subject + '\n\n' + text;
  at('mail').href = `mailto:${SITE.email}?${SITE.emailAlso ? `cc=${SITE.emailAlso}&` : ''}subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`;
  at('gmail').href = `https://mail.google.com/mail/?view=cm&fs=1&to=${SITE.email}${SITE.emailAlso ? `&cc=${SITE.emailAlso}` : ''}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  at('edit').onclick = () => { box.hidden = true; f.hidden = false; $('input:not([type=hidden]):not([tabindex])', f).focus(); };
  at('copy').onclick = async () => {
    const c = at('said'); c.hidden = false;
    try { await navigator.clipboard.writeText(`To: ${SITE.email}\n${SITE.emailAlso ? `Cc: ${SITE.emailAlso}\n` : ''}Subject: ${subject}\n\n${text}`); c.textContent = 'Copied. Paste it into an email.'; }
    catch { getSelection().selectAllChildren($('pre', box)); c.textContent = 'The message is selected. Press and hold, or press Ctrl or Command C, to copy it.'; }
  };
}

// One path for both forms: send through Netlify when that is on, otherwise hand over an email.
async function deliver({ f, box, b, label, subject, text, done }) {
  if (!sends) return byEmail(f, box, subject, text, 'Your message is written but not sent yet.');
  b.disabled = true; b.textContent = 'Sending…';
  try {
    const r = direct ? await fetch(SITE.formEndpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ email: $('input[type=email]', f).value.trim(), _subject: subject, message: text, _gotcha: ($('[tabindex="-1"]', f) || {}).value || '' }) }) : await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(f)).toString() });
    if (!r.ok) throw new Error(r.status);
    reveal(f, box, done); f.reset(); S7.track(f === form ? 'generate_lead' : 'merch_pick'); b.disabled = false; b.textContent = label; return true;
  } catch { byEmail(f, box, subject, text, 'The form couldn’t send this, so here it is, ready to go.'); }
  b.disabled = false; b.textContent = label;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const bad = Object.keys(rules).filter(id => !check(id));
  if (bad.length) { $('#' + bad[0]).focus(); return; }
  const when = niceDate($('#date').value);
  deliver({ f: form, box: out, b: btn, label: 'Send inquiry', subject: `Booking inquiry: ${$('#type').value}, ${when}`, text: message(),
    done: `<h2>Inquiry sent</h2><p>Thanks, ${esc($('#name').value.trim())}. We have your request for ${esc(when)} and will reply to ${esc($('#email').value.trim())}.</p><div class="row"><a class="btn" href="#shows">See the shows</a></div>` });
});

// ---------- cart: send picks while the pieces are samples ----------
const want = $('#want'), mb = $('#m-submit'), mLabel = sends ? 'Send my picks' : 'Prepare my picks'; mb.textContent = mLabel;
const mRules = { 'm-name': () => rules.name($('#m-name').value.trim()), 'm-email': () => rules.email($('#m-email').value.trim()) };
const mCheck = id => { const m = mRules[id](), e = $('#' + id); $('#e-' + id).textContent = m; m ? e.setAttribute('aria-invalid', 'true') : e.removeAttribute('aria-invalid'); return !m; };
want.addEventListener('input', () => Object.keys(mRules).forEach(id => { if ($('#e-' + id).textContent) mCheck(id); }));
want.addEventListener('submit', async e => {
  e.preventDefault();
  const bad = Object.keys(mRules).filter(id => !mCheck(id)); if (bad.length) return $('#' + bad[0]).focus();
  const ask = bag.filter(x => !live(piece(x.id))), list = ask.map(lineText); $('#m-items').value = list.join('; ');
  const sent = await deliver({ f: want, box: $('#m-outcome'), b: mb, label: mLabel, subject: 'Merch picks: ' + list.join('; ').slice(0, 150),
    text: `My picks:\n${list.join('\n')}\n\nName: ${$('#m-name').value.trim()}\nEmail: ${$('#m-email').value.trim()}`,
    done: '<h2>Picks sent</h2><p>Thanks. This isn’t an order and you haven’t been charged. We’ll email you if your picks go on sale.</p><div class="row"><a class="btn" href="#merch">Back to the merch</a></div>' });
  if (sent) { bag = bag.filter(x => !ask.includes(x)); paintBag(); $('#m-outcome').scrollIntoView({ block: 'center' }); }
});
paintBag();

// ---------- band vote on samples (unlisted page: #samples, not in the menu) ----------
$('#v-picks').innerHTML = SITE.merch.map(m => `<label><img src="img/merch-${esc(m.id)}.webp?v=56" alt="" width="900" height="900" loading="lazy"><span><input type="checkbox" value="${esc(m.name)}">${esc(m.name)}</span></label>`).join('');
const vp = () => $$('#v-picks input:checked');
$('#v-picks').addEventListener('change', () => {
  const n = vp().length; $$('#v-picks input').forEach(c => { c.disabled = n >= 3 && !c.checked; });
  $('#v-count').textContent = n === 0 ? 'Pick up to three.' : n === 3 ? 'That’s your three. Untick one to swap.' : `${n} picked, ${3 - n} to go.`; $('#v-err').textContent = '';
});
if (!navigator.share) { $('#vote .btn').textContent = 'Copy my picks'; $('#v-how').textContent = 'Then paste them into the band’s group chat.'; }
$('#vote').addEventListener('submit', async e => {
  e.preventDefault();
  const n = $('#v-name').value.trim(), size = $('#v-size').value, err = $('#v-err');
  if (!vp().length) { err.textContent = 'Pick at least one piece.'; $('#v-picks input').focus(); return; }
  if (!n) { err.textContent = 'Enter your name so we know whose picks these are.'; $('#v-name').focus(); return; }
  err.textContent = '';
  const text = `Sideways Seven sample picks from ${n}: ${vp().map(c => c.value).join(', ')}.${size ? ` Shirt size ${size}.` : ''}`;
  if (navigator.share) { try { await navigator.share({ text }); return; } catch (x) { if (x.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); $('#v-how').textContent = 'Copied. Paste it into the band’s group chat.'; }
  catch { $('#v-how').textContent = 'Copy this into the group chat: ' + text; }
});

// ---------- press kit ----------
$('#songs-count').textContent = songs.length;
$('#copy-bio').onclick = async () => {
  const say = $('#bio-said');
  try { await navigator.clipboard.writeText($('#bio').textContent.trim()); say.textContent = 'Copied.'; }
  catch { getSelection().selectAllChildren($('#bio')); say.textContent = 'The bio is selected. Press and hold to copy it.'; }
};
}
