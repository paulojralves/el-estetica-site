const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navegacao');
const menuGroups = [...nav.querySelectorAll('.nav-group')];

function closeGroups(except) {
  menuGroups.forEach((group) => {
    if (group !== except) group.open = false;
  });
}

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
  if (!open) closeGroups();
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') === 'false');
});

menuGroups.forEach((group) => {
  group.addEventListener('toggle', () => {
    if (group.open) closeGroups(group);
  });
});

nav.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;
  const destination = document.getElementById(link.hash.slice(1));
  const detail = destination?.querySelector('.service-detail');
  if (detail) detail.open = true;
  setMenu(false);
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.header-inner')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const openGroup = menuGroups.find((group) => group.open);
  if (openGroup && nav.contains(document.activeElement)) {
    openGroup.open = false;
    openGroup.querySelector('summary').focus();
  } else if (menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  } else {
    closeGroups();
  }
});

const form = document.querySelector('#booking-form');
const service = document.querySelector('#service');
const intent = document.querySelector('#intent');
const panel = document.querySelector('#message-panel');
const message = document.querySelector('#message');
const status = document.querySelector('#copy-status');
const bookingWhatsApp = document.querySelector('#booking-whatsapp');
const messageWhatsApp = document.querySelector('#message-whatsapp');

function resetMessage() {
  panel.hidden = true;
  status.textContent = '';
}

form.addEventListener('change', resetMessage);

document.querySelectorAll('[data-service], [data-intent]').forEach((link) => {
  link.addEventListener('click', () => {
    if (link.dataset.service) service.value = link.dataset.service;
    if (link.dataset.intent) intent.value = link.dataset.intent;
    resetMessage();
  });
});

const questions = {
  'Disponibilidade para marcar': 'Que disponibilidade têm para uma marcação?',
  'Preço e duração': 'Podem indicar-me o preço e a duração previstos?',
  'Como decorre a primeira visita': 'Podem explicar-me como decorre a primeira visita?',
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const topic = service.value === 'Preciso de ajuda a escolher'
    ? 'Gostaria de receber ajuda para escolher um tratamento.'
    : `Gostaria de saber mais sobre ${service.value.toLocaleLowerCase('pt-PT')}.`;
  message.value = `Olá, E&L Estética Avançada!\n\n${topic} ${questions[intent.value]}\n\nAgradeço desde já.`;
  const whatsappUrl = new URL(bookingWhatsApp.href);
  whatsappUrl.searchParams.set('text', message.value);
  messageWhatsApp.href = whatsappUrl.href;
  panel.hidden = false;
  status.textContent = '';
  message.focus();
});

document.querySelector('#copy-message').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = 'Mensagem copiada.';
  } catch {
    message.focus();
    message.select();
    status.textContent = 'A mensagem está selecionada. Use a opção Copiar do seu dispositivo.';
  }
});

function openCatalogueCategory(hash) {
  const target = document.getElementById(hash.slice(1));
  if (target?.classList.contains('catalog-group')) target.open = true;
}

document.querySelectorAll('a[href^="#precos-"]').forEach((link) => {
  link.addEventListener('click', () => openCatalogueCategory(link.hash));
});

window.addEventListener('hashchange', () => openCatalogueCategory(window.location.hash));
openCatalogueCategory(window.location.hash);
