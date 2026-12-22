// Enhance the Milagro-style links as a keyboard-operable tab list.
const services = document.querySelector('[data-services]');
const tabs = Array.from(services.querySelectorAll('[data-service-tab]'));
const panels = Array.from(services.querySelectorAll('[data-service-panel]'));
let activeService = -1;

services.querySelector('.service-nav').setAttribute('role', 'tablist');
tabs.forEach((tab, index) => {
  const panel = panels[index];
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;
});

function selectService(index) {
  if (index === activeService) return;

  panels[activeService]?.querySelectorAll('[data-slide-in]').forEach((target) => {
    entryObserver.unobserve(target);
    runningEntries.get(target)?.cancel();
  });

  tabs.forEach((tab, position) => {
    const selected = index === position;
    tab.tabIndex = selected ? 0 : -1;
    tab.setAttribute('aria-selected', String(selected));
    panels[position].hidden = !selected;
  });

  activeService = index;
  panels[index].querySelectorAll('[data-slide-in]').forEach((target) => entryObserver.observe(target));
}

function serviceFromHash() {
  return panels.findIndex((panel) => '#' + panel.id === location.hash);
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    selectService(index);
    if (serviceFromHash() >= 0) history.replaceState(history.state, '', tab.hash);
  });

  tab.addEventListener('keydown', (event) => {
    const nextByKey = {
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const next = nextByKey[event.key];
    if (!Number.isInteger(next)) return;

    event.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  });
});

const comparison = document.querySelector('[data-comparison]');
const range = comparison.querySelector('input');

function updateDivider() {
  comparison.style.setProperty('--position', range.value + '%');
  range.setAttribute('aria-valuetext', 'Przed: ' + range.value + '%, po: ' + (100 - range.value) + '%');
}

range.addEventListener('input', updateDivider);
updateDivider();
range.hidden = false;

const menu = document.querySelector('.mobile-nav');
menu.querySelector('nav').addEventListener('click', (event) => {
  if (event.target.closest('a')) menu.open = false;
});
menu.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !menu.open) return;

  menu.open = false;
  menu.querySelector('summary').focus();
});

const studio = document.querySelector('[data-studio-motion]');
const studioGallery = studio.querySelector('.studio-gallery');
const visitHeading = document.querySelector('.visit-heading');
const lipstickEffect = document.querySelector('[data-lipstick-effect]');
const lipstickCanvas = lipstickEffect.querySelector('canvas');
const lipstickImage = lipstickEffect.querySelector('img');
const lipstickInk = lipstickCanvas.getContext('2d');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const heroServiceLink = document.querySelector('[data-hero-services]');
const heroServices = JSON.parse(heroServiceLink.dataset.heroServices);
const heroServiceLabel = heroServiceLink.querySelector('.hero-service-label');
const heroServiceName = heroServiceLabel.querySelector('strong');
const heroServiceDetail = heroServiceLabel.querySelector('span');
const canHover = matchMedia('(hover: hover)');
let heroServiceIndex = 0;

function heroServiceIsPaused() {
  return (
    reducedMotion.matches ||
    document.hidden ||
    heroServiceLink.matches(':focus') ||
    (canHover.matches && heroServiceLink.matches(':hover'))
  );
}

window.setInterval(async () => {
  if (heroServiceIsPaused()) return;

  const exit = heroServiceLabel.animate(
    [
      { opacity: 1, translate: '0 0' },
      { opacity: 0, translate: '0 -7px' },
    ],
    { duration: 170, easing: 'ease-in', fill: 'forwards' },
  );
  await exit.finished;
  exit.cancel();
  if (heroServiceIsPaused()) return;

  heroServiceIndex = (heroServiceIndex + 1) % heroServices.length;
  const [href, name, detail] = heroServices[heroServiceIndex];
  heroServiceLink.setAttribute('href', href);
  heroServiceName.textContent = name;
  heroServiceDetail.textContent = detail;
  heroServiceLabel.animate(
    [
      { opacity: 0, translate: '0 8px' },
      { opacity: 1, translate: '0 0' },
    ],
    { duration: 290, easing: 'cubic-bezier(.2, .7, .25, 1)' },
  );
}, 4000);

const clampProgress = (value) => Math.max(0, Math.min(1, value));
let scrollFrame = 0;
let lipstickProgress = 0;
let previousFrameTime = 0;
let paintedFrame = -1;
const strokeSteps = 260;

const waxStamp = document.createElement('canvas');
waxStamp.width = waxStamp.height = 48;
const waxInk = waxStamp.getContext('2d');
const waxGradient = waxInk.createRadialGradient(24, 23, 2, 24, 24, 23);
waxGradient.addColorStop(0, '#a25155b3');
waxGradient.addColorStop(0.63, '#ac5f6266');
waxGradient.addColorStop(1, '#ac5f6200');
waxInk.fillStyle = waxGradient;
waxInk.fillRect(0, 0, 48, 48);

function waxGrain(seed) {
  const noise = Math.sin(seed * 127.1 + 17.7) * 43758.5453;
  return noise - Math.floor(noise);
}

function lipstickPoint(progress, width, height) {
  const angle = -0.56 + progress * Math.PI * 2;
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  const contour = (Math.abs(cosine) ** 2.8 + Math.abs(sine) ** 2.8) ** (-1 / 2.8);
  const wobble = 1 + 0.014 * Math.sin(angle * 5 + 0.4) + 0.008 * Math.cos(angle * 11);
  return {
    x: width / 2 + (width / 2 - 12) * cosine * contour * wobble,
    y: height / 2 + (height / 2 - 11) * sine * contour * wobble,
    angle: -19 * cosine - 6,
  };
}

function drawLipstick(progress, width, height) {
  const active = progress > 0 && lipstickImage.naturalWidth > 0 && lipstickInk;
  lipstickEffect.toggleAttribute('data-active', Boolean(active));
  if (!active) return;

  const scale = Math.min(devicePixelRatio || 1, 2);
  const bufferWidth = Math.round(width * scale);
  const bufferHeight = Math.round(height * scale);
  const frame = Math.floor(progress * strokeSteps);
  const tip = lipstickPoint(progress, width, height);
  lipstickEffect.style.setProperty('--lipstick-x', tip.x + 'px');
  lipstickEffect.style.setProperty('--lipstick-y', tip.y + 'px');
  lipstickEffect.style.setProperty('--lipstick-angle', tip.angle + 'deg');

  const resized = lipstickCanvas.width !== bufferWidth || lipstickCanvas.height !== bufferHeight;
  if (!resized && frame === paintedFrame) return;
  if (resized) {
    lipstickCanvas.width = bufferWidth;
    lipstickCanvas.height = bufferHeight;
  }
  lipstickInk.setTransform(scale, 0, 0, scale, 0, 0);
  if (resized || frame < paintedFrame) {
    lipstickInk.clearRect(0, 0, width, height);
    paintedFrame = -1;
  }

  const waxWidth = Math.min(20, Math.max(12, width * 0.039));
  lipstickInk.fillStyle = '#9b4a4b';
  // Keep deposited wax on the canvas when scrolling forward.
  for (let step = paintedFrame + 1; step <= frame; step++) {
    const t = step / strokeSteps;
    const { x, y } = lipstickPoint(t, width, height);
    const pressure = 0.68 + 0.18 * Math.sin(t * 19) + 0.12 * waxGrain(step);
    const widthAtPoint = waxWidth * pressure;
    const half = widthAtPoint / 2;

    lipstickInk.globalAlpha = 0.26 + waxGrain(step + 300) * 0.22;
    lipstickInk.drawImage(waxStamp, x - half, y - half, widthAtPoint, widthAtPoint);

    // Irregular deposits around the soft core create the dry edge of the wax.
    for (let grain = 0; grain < 13; grain++) {
      const seed = step * 19 + grain * 631;
      const direction = waxGrain(seed) * Math.PI * 2;
      const distance = Math.sqrt(waxGrain(seed + 11)) * half * 1.24;
      const size = 0.32 + waxGrain(seed + 29) * 1.45;
      lipstickInk.globalAlpha = 0.1 + waxGrain(seed + 47) * 0.41;
      lipstickInk.fillRect(
        x + Math.cos(direction) * distance,
        y + Math.sin(direction) * distance,
        size,
        size * 0.72,
      );
    }
  }
  lipstickInk.globalAlpha = 1;
  paintedFrame = frame;
}

function updateScrollMotion(time) {
  scrollFrame = 0;
  if (reducedMotion.matches) {
    previousFrameTime = 0;
    return;
  }

  const { top, height } = studioGallery.getBoundingClientRect();
  const viewport = document.documentElement.clientHeight;
  const galleryCenter = top + height / 2;
  const heading = visitHeading.getBoundingClientRect();
  const progress = clampProgress((0.88 * viewport - galleryCenter) / (0.76 * viewport));
  studio.style.setProperty('--studio-progress', progress.toFixed(4));
  const target = clampProgress((0.97 * viewport - heading.top) / (0.8 * viewport));
  const elapsed = previousFrameTime ? Math.min(time - previousFrameTime, 50) : 16;
  const difference = target - lipstickProgress;
  lipstickProgress =
    Math.abs(difference) < 0.002 ? target : lipstickProgress + difference * (1 - Math.exp(-elapsed / 85));
  drawLipstick(lipstickProgress, heading.width, heading.height);

  // Let the tip catch up to a wheel step over consecutive animation frames.
  if (lipstickProgress !== target) {
    previousFrameTime = time;
    scheduleScrollUpdate();
  } else {
    previousFrameTime = 0;
  }
}

function scheduleScrollUpdate() {
  if (!scrollFrame && !reducedMotion.matches) {
    scrollFrame = requestAnimationFrame(updateScrollMotion);
  }
}

window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
window.addEventListener('resize', scheduleScrollUpdate);
window.addEventListener('pageshow', scheduleScrollUpdate);
lipstickImage.addEventListener('load', scheduleScrollUpdate);
reducedMotion.addEventListener('change', scheduleScrollUpdate);
scheduleScrollUpdate();

const entryDirections = { left: [-1, 0], right: [1, 0], up: [0, 1] };
const runningEntries = new Map();
const entryObserver = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || target.closest('[data-service-panel][hidden]')) continue;

      entryObserver.unobserve(target);
      if (reducedMotion.matches || target.matches(':focus-within')) continue;

      const [x, y] = entryDirections[target.dataset.slideIn];
      const distance = document.documentElement.clientWidth < 650 ? 34 : 70;
      const offset = (length) => `${x * length}px ${y * length}px`;
      const animation = target.animate(
        [
          { translate: offset(distance), offset: 0, easing: 'cubic-bezier(.16, .7, .23, 1)' },
          { translate: offset(-distance * 0.085), offset: 0.77, easing: 'cubic-bezier(.3, 0, .35, 1)' },
          { translate: '0px 0px', offset: 1 },
        ],
        { duration: 840, delay: Number(target.dataset.slideDelay || 0), fill: 'backwards' },
      );
      runningEntries.set(target, animation);
      const forget = () => {
        if (runningEntries.get(target) === animation) runningEntries.delete(target);
      };
      animation.addEventListener('finish', forget, { once: true });
      animation.addEventListener('cancel', forget, { once: true });
    }
  },
  { rootMargin: '0px 0px -7% 0px', threshold: 0.12 },
);

document.querySelectorAll('[data-slide-in]').forEach((target) => {
  if (!target.closest('[data-service-panel]')) entryObserver.observe(target);
});
selectService(Math.max(0, serviceFromHash()));
window.addEventListener('hashchange', () => {
  const index = serviceFromHash();
  if (index < 0 || index === activeService) return;

  selectService(index);
  panels[index].scrollIntoView();
});
document.addEventListener('focusin', (event) => {
  runningEntries.get(event.target.closest('[data-slide-in]'))?.cancel();
});
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) runningEntries.forEach((animation) => animation.cancel());
});
