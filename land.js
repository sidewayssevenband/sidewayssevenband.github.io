// Shared by the pages that ads point to: party, venues, broken-bow and stockyards.
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
$$('[data-mail]').forEach(a => { a.href = 'mailto:' + SITE.email; a.innerHTML = esc(SITE.email).replace('@', '<wbr>@'); });

// recordings
const PLAY = '<path d="M5 2v20l16-10z"/>', PAUSE = '<path d="M4 2h6v20H4zM14 2h6v20h-6z"/>', box = $('.clips');
if (box) {
  box.innerHTML = SITE.tracks.map((t, i) => `<li><button type="button" data-track="${i}" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true">${PLAY}</svg><span>${esc(t.title)}<small>${esc(t.credit)}</small></span><span>${esc(t.length)}</span></button></li>`).join('');
  box.insertAdjacentHTML('afterend', `<h2 style="margin-top:56px">Watch the band</h2><div class="vids">${SITE.videos.map(v => `<figure><video controls playsinline preload="none" poster="../${esc(v.poster)}" aria-label="${esc(v.title)}"><source src="../${esc(v.src)}" type="video/mp4"></video><figcaption><b>${esc(v.title)}</b>${esc(v.about)}</figcaption></figure>`).join('')}</div>`);
  const au = new Audio(); let cur = -1; au.preload = 'none';
  const vids = $$('.vids video'); vids.forEach(v => v.addEventListener('play', () => { au.pause(); vids.forEach(o => o !== v && o.pause()); })); au.addEventListener('play', () => vids.forEach(v => v.pause()));
  const paint = () => $$('button', box).forEach((b, i) => { const on = i === cur && !au.paused && !au.ended; b.setAttribute('aria-pressed', on); $('svg', b).innerHTML = on ? PAUSE : PLAY; });
  $$('button', box).forEach((b, i) => b.onclick = () => { if (i === cur && !au.paused) return au.pause(); if (i !== cur) { cur = i; au.src = '../' + SITE.tracks[i].src; } au.play().catch(() => {}); });
  for (const e of ['play', 'pause', 'ended']) au.addEventListener(e, paint);
}

// the dated page follows config.js, and says so when the show is over
$$('[data-until]').forEach(e => e.hidden = Date.now() > Date.parse(e.dataset.until));
const at = document.body.dataset.show;
if (at) {
  const s = SITE.shows.find(x => x.id === at), over = !s || Date.now() > Date.parse(s.end);
  $('#ahead').hidden = over; $('#over').hidden = !over;
  if (s && !over) {
    $('#when').textContent = s.date; $('#time').textContent = s.time; $('#place').textContent = s.venue; $('#addr').textContent = s.address; if ($('#cost') && s.tickets) $('#cost').textContent = s.tickets;
    $('#go').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.venue + ', ' + s.address);
    const z = t => new Date(t).toISOString().replace(/[-:]|\.\d+/g, '');
    $('#gcal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Sideways Seven at ' + s.venue) + '&dates=' + z(s.start) + '/' + z(s.end) + '&location=' + encodeURIComponent(s.address);
    $('#ics').href = '../' + s.ics;
  }
}

// short inquiry form
const f = $('#ask');
if (f) {
  const out = $('#out'), btn = $('button', f), direct = /^https:\/\/formspree\.io\/f\/\w+$/.test(SITE.formEndpoint || ''), d = new Date();
  const today = [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'), date = $('[type=date]', f);
  if (date) date.min = today;
  btn.textContent = direct ? 'Send my date' : 'Prepare my message';
  $('#how').textContent = direct ? '' : 'Next, your email opens with the message written. Press send there and it’s on its way.';
  const fields = $$('[data-label]', f), nice = v => new Date(v + 'T12:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const check = e => {
    const v = e.value.trim(), m = e.required && !v ? e.dataset.miss : e.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Check the email. It should look like name@example.com.' : e.type === 'date' && (e.validity.badInput || v < today && v) ? 'Pick a date that hasn’t passed.' : e.type === 'tel' && v && v.replace(/\D/g, '').length < 10 ? 'Enter all 10 digits, with area code.' : '';
    $('#e-' + e.id).textContent = m; m ? e.setAttribute('aria-invalid', 'true') : e.removeAttribute('aria-invalid'); return !m;
  };
  fields.forEach(e => { e.setAttribute('aria-describedby', 'e-' + e.id); e.addEventListener('blur', () => e.value && check(e)); e.addEventListener('input', () => e.hasAttribute('aria-invalid') && check(e)); });
  const show = html => { f.hidden = true; out.innerHTML = html; out.hidden = false; out.focus({ preventScroll: true }); out.scrollIntoView({ block: 'center' }); };
  const hand = (subject, text, note) => {
    show(`<h2>One step left: send it</h2><p>${esc(note)} Email it to <b style="overflow-wrap:anywhere">${esc(SITE.email)}</b>.</p><div class="row"><a class="btn" id="gmail" target="_blank" rel="noopener">Open in Gmail</a><a class="btn line" id="mail">Use another email app</a><button class="btn line" type="button" id="copy">Copy the message</button><button class="btn line" type="button" id="edit">Edit</button></div><p role="status" id="said" style="font-weight:700"></p><pre></pre>`);
    $('pre', out).textContent = subject + '\n\n' + text;
    $('#mail').href = `mailto:${SITE.email}?${SITE.emailAlso ? `cc=${SITE.emailAlso}&` : ''}subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replace(/\n/g, '\r\n'))}`;
    $('#gmail').href = `https://mail.google.com/mail/?view=cm&fs=1&to=${SITE.email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    $('#edit').onclick = () => { out.hidden = true; f.hidden = false; fields[0].focus(); };
    $('#copy').onclick = async () => { try { await navigator.clipboard.writeText(`To: ${SITE.email}\nSubject: ${subject}\n\n${text}`); $('#said').textContent = 'Copied. Paste it into an email.'; } catch { getSelection().selectAllChildren($('pre', out)); $('#said').textContent = 'The message is selected. Press and hold to copy it.'; } };
  };
  f.addEventListener('submit', async e => {
    e.preventDefault(); const bad = fields.filter(x => !check(x)); if (bad.length) return bad[0].focus();
    const text = fields.map(x => { const v = x.value.trim(); return v && `${x.dataset.label}: ${x.type === 'date' ? nice(v) : v}`; }).concat('Page: ' + document.body.dataset.page, S7.from && 'Came from: ' + S7.from).filter(Boolean).join('\n');
    const subject = f.dataset.subject + (date && date.value ? ', ' + nice(date.value) : '');
    if (!direct) return hand(subject, text, 'Your message is written but not sent yet.');
    btn.disabled = true; btn.textContent = 'Sending…';
    try {
      const r = await fetch(SITE.formEndpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ email: $('[type=email]', f).value.trim(), _subject: subject, message: text, _gotcha: $('#extra').value }) });
      if (!r.ok) throw 0;
      S7.track('generate_lead'); show('<h2>Sent</h2><p>Thanks. We have your message and will reply by email.</p><div class="row"><a class="btn" href="../">See the band’s website</a></div>');
    } catch { hand(subject, text, 'The form couldn’t send this, so here it is, ready to go.'); }
    btn.disabled = false; btn.textContent = 'Send my date';
  });
}
}
