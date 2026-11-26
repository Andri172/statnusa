// StatNusa entry point: hash routing between the five pages.
//
// Routes: #/ overview, #/population, #/economy, #/provinces, #/about.
// Views ask for a redraw by dispatching 'sn-rerender' on the window (after a
// filter, sort or comparison change); charts are canvas, so a window resize
// redraws too.

import { overviewView, populationView, economyView, provincesView, aboutView } from './views.js';

const ROUTES = {
  '/': overviewView,
  '/population': populationView,
  '/economy': economyView,
  '/provinces': provincesView,
  '/about': aboutView,
};

const main = document.querySelector('#app');
const navLinks = document.querySelectorAll('.nav a');

function currentPath() {
  const hash = window.location.hash.replace(/^#/, '');
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const path = currentPath();
  navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + path));
  ROUTES[path](main);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
window.addEventListener('sn-rerender', () => ROUTES[currentPath()](main));

let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => ROUTES[currentPath()](main), 180);
});

render();
