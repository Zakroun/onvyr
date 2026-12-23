const preference = matchMedia('(prefers-reduced-motion: reduce)');
const photos = document.querySelectorAll<HTMLElement>('[data-depth]');
const reveals = document.querySelectorAll<HTMLElement>('section[id], section[id] .photo, #craft ol');
let frame = 0;

function paint() {
  frame = 0;
  const height = innerHeight;
  for (const photo of photos) {
    const box = photo.getBoundingClientRect();
    if (box.top > height || box.bottom < 0) continue;
    const progress = (height - box.top) / (height + box.height);
    photo.style.setProperty('--travel', String(progress - 0.5));
  }
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(paint);
}

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.remove('waiting');
    observer.unobserve(entry.target);
  }
}, { rootMargin: '0px 0px -7%' });

function setup() {
  observer.disconnect();
  const animate = !preference.matches;
  reveals.forEach(element => {
    const wait = animate && element.getBoundingClientRect().top >= innerHeight;
    element.classList.toggle('waiting', wait);
    if (wait) observer.observe(element);
  });
  for (const event of ['scroll', 'resize']) {
    if (animate) window.addEventListener(event, schedule, { passive: true });
    else window.removeEventListener(event, schedule);
  }
  if (animate) schedule();
}
preference.addEventListener('change', setup);
setup();
