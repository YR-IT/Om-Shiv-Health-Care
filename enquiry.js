const enquiry = document.querySelector('#care-enquiry');
const { mobile, topic, start } = enquiry.elements;
const today = new Date();
start.min = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');

function updateTopic() {
  const care = ['Elder care', 'Patient care', 'Daily assistance'].includes(topic.value);
  for (const label of enquiry.querySelectorAll('[data-branch]')) {
    const visible = label.dataset.branch === 'equipment' ? topic.value === 'Equipment' : care;
    label.hidden = !visible;
    label.querySelector('input, select').disabled = !visible;
  }
}

function validateMobile() {
  const number = mobile.value.replace(/[\s().-]/g, '');
  const valid = /^(?:[6-9]\d{9}|0[6-9]\d{9}|91[6-9]\d{9}|\+91[6-9]\d{9})$/.test(number)
    || (/^\+[1-9]\d{6,14}$/.test(number) && !number.startsWith('+91'));
  mobile.setCustomValidity(mobile.value && !valid ? 'Enter a valid Indian mobile number or an international number starting with + and its country code.' : '');
}

const areaHint = new URLSearchParams(location.search).get('area');
if (areaHint) enquiry.elements.area.value = areaHint.slice(0, 120);
const requestedTopic = new URLSearchParams(location.search).get('topic');
if ([...topic.options].some(option => option.value === requestedTopic)) topic.value = requestedTopic;
if (topic.value === 'Equipment') {
  enquiry.elements.namedItem('item').value = (new URLSearchParams(location.search).get('item') || '').slice(0, 120);
}
const service = new URLSearchParams(location.search).get('service');
if (service && requestedTopic === topic.value && topic.value !== 'Equipment') {
  enquiry.elements.message.value = 'I would like to enquire about ' + service.slice(0, 100) + '.';
}
topic.addEventListener('change', updateTopic);
mobile.addEventListener('input', validateMobile);
window.addEventListener('pageshow', updateTopic);
updateTopic();
enquiry.hidden = false;

enquiry.addEventListener('submit', event => {
  event.preventDefault();
  for (const input of [enquiry.elements.name, enquiry.elements.area]) input.value = input.value.trim();
  validateMobile();
  if (!enquiry.reportValidity()) return;

  const fields = new FormData(enquiry);
  const labels = {name:'Name', mobile:'Callback number', area:'Locality', topic:'Topic', schedule:'Preferred schedule', item:'Equipment needed', start:'Preferred start date', callback:'Best time to call', message:'Additional details'};
  const lines = ['Hello Om Shiv, I would like to make an enquiry.'];
  for (const [key, value] of fields) {
    if (value.trim()) lines.push(labels[key] + ': ' + value.trim());
  }
  const destination = new URL('https://wa.me/916397828328');
  destination.searchParams.set('text', lines.join('\n'));
  window.location.assign(destination);
});
