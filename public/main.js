// Silent preview loops: load and play only while on screen.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
if (!still) {
  const watcher = new IntersectionObserver((entries) => {
    for (const { target: v, isIntersecting } of entries) {
      if (isIntersecting) {
        if (!v.src) v.src = v.dataset.src;
        v.play().catch(() => {});
      } else v.pause();
    }
  }, { threshold: 0.2 });
  document.querySelectorAll('video[data-src]').forEach((v) => watcher.observe(v));
}

// Wide screens: the video section stays in place while scrolling moves the row sideways.
// Phones, short windows and reduced motion get a normal swipeable row.
const reel = document.getElementById('videography');
const track = reel.querySelector('.track');
const bar = reel.querySelector('.progress i');
const wide = matchMedia('(min-width: 1000px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)');
let travel = 0;
const place = () => {
  if (!travel) return;
  const done = Math.min(1, Math.max(0, (72 - reel.getBoundingClientRect().top) / travel));
  track.style.transform = `translate3d(${-done * travel}px,0,0)`;
  bar.style.transform = `scaleX(${done})`;
};
const layout = () => {
  reel.classList.toggle('pinned', wide.matches);
  travel = wide.matches ? Math.max(0, track.offsetWidth - document.documentElement.clientWidth) : 0;
  reel.style.height = wide.matches ? `${travel + innerHeight - 72}px` : '';
  track.style.transform = '';
  place();
};
addEventListener('scroll', () => requestAnimationFrame(place), { passive: true });
addEventListener('resize', layout);
addEventListener('load', layout);
document.fonts.ready.then(layout);
layout();
// Keyboard: bring a focused video into view.
track.addEventListener('focusin', (e) => {
  if (!travel || !e.target.matches(':focus-visible')) return;
  reel.querySelector('.pin').scrollLeft = 0;
  const x = e.target.closest('.slide').offsetLeft - track.firstElementChild.offsetLeft;
  scrollTo({ top: reel.offsetTop - 72 + Math.min(x, travel), behavior: 'instant' });
});

// Mark the current section in the menu.
const links = [...document.querySelectorAll('.nav nav a')];
const sections = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    const link = links.find((l) => l.hash === `#${target.id}`);
    if (isIntersecting) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}, { rootMargin: '-45% 0px -54% 0px' });
links.forEach((l) => sections.observe(document.querySelector(l.hash)));

// Video player. Without JavaScript the links simply open the video file.
const player = document.getElementById('player');
const screen = player.querySelector('video');
document.querySelectorAll('.clip').forEach((clip) => {
  clip.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    document.getElementById('player-title').textContent = clip.dataset.title;
    screen.poster = clip.querySelector('video').poster;
    screen.src = clip.href;
    player.showModal();
    screen.play().catch(() => {});
  });
});
document.getElementById('close').addEventListener('click', () => player.close());
player.addEventListener('click', (e) => { if (e.target === player) player.close(); });
player.addEventListener('close', () => { screen.pause(); screen.removeAttribute('src'); screen.load(); });
