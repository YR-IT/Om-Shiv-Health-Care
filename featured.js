const features = [
  ['Home healthcare.', 'On familiar ground.', 'Arrange nursing visits, everyday assistance or recovery equipment for someone you love. Start with a conversation about what they need.', 'Discuss your care needs', '/contact/#enquiry', 'catalogue/nursing', 'A nurse checking a patient’s blood pressure at home'],
  ['Daily support.', 'At your pace.', 'From breakfast to evening company, start with the part of the day when an extra pair of hands would help.', 'Explore services', '/services/', 'routine', 'A caregiver and an older man preparing breakfast together'],
  ['Room to move.', 'Space to recover.', 'Plan for mobility aids and bedside equipment with practical questions about fit, delivery and setup.', 'Explore equipment', '/equipment/', 'mobility', 'A wheelchair beside a sofa in a bright living room']
];
const choices = document.querySelector('.spot-choices');
const buttons = [...choices.querySelectorAll('button')];
const story = document.querySelector('#spot-story');
const image = document.querySelector('#spot-image');
const link = document.querySelector('#spot-link');
choices.hidden = false;
buttons.forEach((button, index) => button.addEventListener('click', () => {
  const [heading, accent, copy, action, href, photo, alt] = features[index];
  story.querySelector('h1').firstChild.textContent = heading;
  story.querySelector('em').textContent = accent;
  story.querySelector('p').textContent = copy;
  link.textContent = action;
  link.href = href;
  image.src = '/assets/' + photo + '.jpg';
  image.alt = alt;
  buttons.forEach((option, i) => option.setAttribute('aria-pressed', String(i === index)));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) story.animate([{opacity:.6,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:220});
}));

const arrows = document.querySelector('.slider-arrows');
arrows.hidden = false;
arrows.addEventListener('click', event => {
  const arrow = event.target.closest('button');
  if (!arrow) return;
  const current = buttons.findIndex(button => button.getAttribute('aria-pressed') === 'true');
  buttons[(current + Number(arrow.dataset.step) + buttons.length) % buttons.length].click();
});
