document.documentElement.classList.add('js');
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.site-nav');
if (menuButton && navigation) {
  function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    navigation.dataset.open = String(open);
  }
  menuButton.addEventListener('click', function () {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  navigation.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });
}
const form = document.querySelector('#project-form');
if (form) {
  const preview = document.querySelector('#message-preview');
  const number = '27629133037';
  const allowedServices = ['one-page', 'business', 'shop', 'booking', 'advert', 'unsure'];
  const allowedPlans = ['once-off', 'monthly', 'unsure'];
  const requestedService = new URLSearchParams(window.location.search).get('service');
  if (allowedServices.includes(requestedService)) form.elements.type.value = requestedService;
  document.querySelectorAll('[data-service], [data-plan]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (allowedServices.includes(link.dataset.service)) form.elements.type.value = link.dataset.service;
      if (allowedPlans.includes(link.dataset.plan)) form.elements.plan.value = link.dataset.plan;
      updatePreview();
    });
  });
  function selectedText(field) {
    return field.value ? field.options[field.selectedIndex].text : 'Not selected yet';
  }
  function messageText() {
    const name = form.elements.name.value.trim() || 'Not added yet';
    const business = form.elements.business.value.trim() || 'Not added yet';
    const details = form.elements.details.value.trim() || 'Not added yet';
    return [
      'Hi Vexel Technologies, I would like a quote.',
      'Name: ' + name,
      'Business: ' + business,
      'Service: ' + selectedText(form.elements.type),
      'Payment preference: ' + selectedText(form.elements.plan),
      'Project details: ' + details
    ].join('\n');
  }
  function updatePreview() { if (preview) preview.value = messageText(); }
  form.addEventListener('input', updatePreview);
  form.addEventListener('change', updatePreview);
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    window.location.assign('https://wa.me/' + number + '?text=' + encodeURIComponent(messageText()));
  });
  updatePreview();
}
