const cards = [...document.querySelectorAll('.listing')];
const switcher = document.querySelector('.catalog-switch');
const toolbar = document.querySelector('.catalog-tools');
const search = toolbar.querySelector('input');
const categories = document.querySelector('#categories');
const empty = document.querySelector('.no-results');
let view = 'care';
let category = 'All';

function filter() {
  const query = search.value.toLowerCase().trim();
  let count = 0;
  for (const card of cards) {
    const matches = card.dataset.group === view && (category === 'All' || card.dataset.category === category) && card.textContent.toLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) count++;
  }
  document.querySelector('.result-title').textContent = count + (view === 'care' ? (count === 1 ? ' care service' : ' care services') : (count === 1 ? ' equipment item' : ' equipment items'));
  empty.hidden = count !== 0;
  for (const button of categories.children) button.setAttribute('aria-pressed', String(button.textContent === category));
}

function setView(next) {
  view = next;
  category = 'All';
  search.value = '';
  const names = new Set(['All', ...cards.filter(card => card.dataset.group === view).map(card => card.dataset.category)]);
  categories.replaceChildren(...Array.from(names, name => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.addEventListener('click', () => { category = name; filter(); });
    return button;
  }));
  for (const button of (switcher?.children || [])) button.setAttribute('aria-pressed', String(button.dataset.view === view));
  filter();
}
for (const button of (switcher?.children || [])) button.addEventListener('click', () => setView(button.dataset.view));
search.addEventListener('input', filter);
empty.querySelector('button').addEventListener('click', () => { setView(view); search.focus(); });
if (switcher) switcher.hidden = false;
toolbar.hidden = false;
setView(document.querySelector('.catalog-surface').dataset.defaultView || view);
