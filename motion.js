// Movement that answers scrolling. Nothing here is needed to read or use the site.
{
const calm = matchMedia('(prefers-reduced-motion:reduce)'), $$ = s => [...document.querySelectorAll(s)];

// ---------- rows wipe in sideways the first time they come on screen ----------
if (!calm.matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('mo');
  const see = new IntersectionObserver(list => {
    let n = 0;
    list.forEach(e => { if (e.isIntersecting) { e.target.style.setProperty('--d', Math.min(n++, 6) * .07 + 's'); e.target.classList.add('in'); see.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px' });
  $$('.gig,.later li,.past li,.listen ul li,#kinds li').forEach(e => see.observe(e));
}

// ---------- dusk scene ----------
const scene = document.querySelector('.dusk');
if (scene) {
  const stay = scene.querySelector('.stay'), pan = scene.querySelector('.pan'), words = scene.querySelector('h2');
  // where each bulb is in the photo, left to right
  const bulbs = [[7.7,53.8],[8.4,55.7],[9.6,55.7],[11.1,52.9],[16,52.3],[20.3,55.2],[28,57.3],[31.4,57],[34.4,56],[37.1,54.4],[38.5,56.3],[39.9,56.8],[40.9,55.5],[41.8,53.4],[45.2,51.4],[47.8,53.9],[50.3,55.9],[54.4,57],[59.2,55.1],[70.4,55.3],[73.4,52.8],[78.5,52.5],[79,54.9],[80.3,57.6],[81.3,55.2],[83.8,56.5],[86.7,57.6],[89.7,58],[93.2,58.3],[97.2,57.8]]
    .map(([x, y]) => { const b = document.createElement('i'); b.style.left = x + '%'; b.style.top = y + '%'; pan.append(b); return b; });
  let due = false;
  const draw = () => {
    due = false;
    const r = scene.getBoundingClientRect(), vh = innerHeight, vw = stay.clientWidth;
    if (r.bottom < 0 || r.top > vh || !r.height) return;
    const w = pan.offsetWidth;
    if (calm.matches) { pan.style.transform = `translate(${-(w - vw) / 2}px,6%)`; words.style.transform = `translate(${(w - words.offsetWidth) / 2}px,0)`; return; }
    const whole = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))),                    // entering to leaving
          held = Math.min(1, Math.max(0, (80 - r.top) / Math.max(1, r.height - stay.offsetHeight))); // while it is held in place
    const x = -(w - vw) * (.12 * whole + .88 * held), tw = words.offsetWidth;
    pan.style.transform = `translate3d(${x}px,6%,0)`;
    words.style.transform = `translate3d(${vw * .62 - whole * (tw + vw * .2) - x}px,0,0)`;
    bulbs.forEach((b, i) => b.classList.toggle('lit', whole > .26 + i * .009));
  };
  const ask = () => { if (!due) { due = true; requestAnimationFrame(draw); } };
  for (const e of ['scroll', 'resize', 'hashchange']) addEventListener(e, ask, { passive: true });
  document.fonts && document.fonts.ready.then(ask); calm.addEventListener('change', ask); ask();
}

// ---------- silent live loop: plays only while it is on screen, and always has a stop button ----------
const v = document.querySelector('.loop video'), b = document.querySelector('.loop button');
if (v) {
  const save = navigator.connection && navigator.connection.saveData; let want = !calm.matches && !save;
  const paint = () => { b.setAttribute('aria-label', v.paused ? 'Play the silent clip' : 'Pause the silent clip'); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${v.paused ? 'M5 2v20l16-10z' : 'M4 2h6v20H4zM14 2h6v20h-6z'}"/></svg>`; };
  v.muted = true; v.addEventListener('play', paint); v.addEventListener('pause', paint); paint();
  b.onclick = () => { want = v.paused; want ? v.play().catch(() => {}) : v.pause(); };
  new IntersectionObserver(l => { const on = l[l.length - 1].isIntersecting; on && want ? v.play().catch(() => {}) : v.pause(); }, { threshold: .25 }).observe(v);
}
}
