document.documentElement.classList.add('has-js');
const root = document.documentElement;
const button = document.querySelector('.theme-toggle');
function setTheme(theme) {
  root.dataset.theme = theme;
  button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  button.firstElementChild.textContent = theme === 'dark' ? '☀' : '☾';
  document.querySelector('meta[name=theme-color]').content = theme === 'dark' ? '#101a29' : '#f8f7f4';
}
let theme = 'light';
try { theme = localStorage.getItem('theme') || 'light'; } catch {}
setTheme(theme === 'dark' ? 'dark' : 'light');
button.addEventListener('click', () => { const next = root.dataset.theme === 'dark' ? 'light' : 'dark'; setTheme(next); try { localStorage.setItem('theme', next); } catch {} });
const toggle = document.querySelector('.menu-toggle'), nav = document.querySelector('nav');
function menu(open) { nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); }
toggle.addEventListener('click', () => menu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); toggle.focus(); } });
document.addEventListener('click', e => { if (!nav.contains(e.target) && !toggle.contains(e.target)) menu(false); });
const filters = document.querySelector('.filters'), search = document.querySelector('#pub-search'), year = document.querySelector('#pub-year'), type = document.querySelector('#pub-type');
const publications = [...document.querySelectorAll('.publication')];
function filter() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  publications.forEach(p => { const match = (!query || p.textContent.toLowerCase().includes(query)) && (!year.value || p.dataset.year === year.value) && (!type.value || p.dataset.type === type.value); p.hidden = !match; if (match) count++; });
  document.querySelector('#pub-count').textContent = count ? count + (count === 1 ? ' publication' : ' publications') : 'No publications match your filters.';
}
filters.hidden = false;
[search, year, type].forEach(el => el.addEventListener('input', filter));
filter();
document.querySelector('#year').textContent = new Date().getFullYear();
