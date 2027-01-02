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
