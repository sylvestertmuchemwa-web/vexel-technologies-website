document.documentElement.classList.add('js');
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.site-nav');
if (menuButton && navigation) {
  function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    navigation.dataset.open = String(open);
  }
  menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  navigation.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });
}
const form = document.querySelector('#project-form');
if (form) {
  const preview = document.querySelector('#message-preview');
  const error = document.querySelector('#form-error');
  const fields = form.elements;
  const serviceMap = {'one-page':'1', business:'2', shop:'4', booking:'5', advert:'8', unsure:'unsure'};
  const requested = new URLSearchParams(window.location.search).get('service');
  if (serviceMap[requested]) fields.type.value = serviceMap[requested];
  document.querySelectorAll('[data-service], [data-plan]').forEach(link => {
    link.addEventListener('click', () => {
      if (link.dataset.service) fields.type.value = link.dataset.service;
      if (link.dataset.plan) fields.plan.value = link.dataset.plan;
      updatePreview();
    });
  });
  function selected(field) {
    return field.options[field.selectedIndex]?.text || 'Not selected';
  }
  function messageText() {
    const lines = [
      'Hi Vexel Technologies, I would like a quote.',
      'Name: ' + (fields.name.value.trim() || 'Not added yet'),
      'Business: ' + (fields.business.value.trim() || 'Not added yet'),
      'Service: ' + selected(fields.type),
      'Payment preference: ' + selected(fields.plan),
      'Preferred contact: ' + fields.contact.value,
      'Timeframe: ' + fields.timeframe.value,
      'Project details: ' + (fields.details.value.trim() || 'Not added yet')
    ];
    if (fields.email.value.trim()) lines.push('Email: ' + fields.email.value.trim());
    return lines.join('\n');
  }
  function updatePreview() {
    fields.email.required = fields.contact.value === 'Email';
    if (preview) preview.value = messageText();
  }
  function showError(message) {
    if (!error) return;
    error.textContent = message;
    error.hidden = !message;
  }
  form.addEventListener('input', () => { showError(''); updatePreview(); });
  form.addEventListener('change', () => { showError(''); updatePreview(); });
  form.addEventListener('invalid', event => {
    const label = event.target.closest('label')?.textContent.trim().split('\n')[0] || 'this field';
    showError('Please complete ' + label + ' with a valid value.');
  }, true);
  form.addEventListener('submit', event => {
    event.preventDefault();
    updatePreview();
    if (!form.reportValidity()) return;
    if (!fields.name.value.trim() || !fields.business.value.trim() || !fields.details.value.trim()) {
      showError('Please enter your name, business name and project details.');
      return;
    }
    const url = 'https://wa.me/27629133037?text=' + encodeURIComponent(messageText());
    try { window.location.assign(url); }
    catch { showError('WhatsApp could not open. Use the direct chat link or copy the message preview.'); }
  });
  updatePreview();
}
const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
