const whatsappNumber = '22872184139';

const openWhatsapp = (message) => {
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener');
};

const openDialog = (dialog) => {
  if (dialog?.showModal) dialog.showModal();
};

document.querySelector('[data-year]').textContent = new Date().getFullYear();

const header = document.querySelector('[data-header]');
window.addEventListener('scroll', () => header.classList.toggle('stuck', window.scrollY > 42), { passive: true });

const menuToggle = document.querySelector('[data-menu-toggle]');
const nav = document.querySelector('[data-nav]');
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuToggle.classList.toggle('open', !expanded);
  nav.classList.toggle('open', !expanded);
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.classList.remove('open');
  nav.classList.remove('open');
}));

const chatDialog = document.querySelector('[data-chat-dialog]');
const bookingDialog = document.querySelector('[data-booking-dialog]');
document.querySelector('[data-open-chat]').addEventListener('click', () => openDialog(chatDialog));

document.querySelectorAll('[data-close-dialog]').forEach((button) => button.addEventListener('click', () => button.closest('dialog').close()));
document.querySelectorAll('dialog').forEach((dialog) => dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
}));

document.querySelectorAll('[data-open-booking]').forEach((button) => button.addEventListener('click', () => {
  bookingDialog.querySelector('[name="type"]').value = button.dataset.type || 'Demande d’information';
  openDialog(bookingDialog);
}));

document.querySelector('[data-chat-form]').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  openWhatsapp(`Bonjour Appart by Japhet, je m'appelle ${data.get('name')}.\n\n${data.get('message')}`);
});

document.querySelector('[data-booking-form]').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  openWhatsapp(`Bonjour Appart by Japhet, je souhaite demander une disponibilité.\n\nService : ${data.get('type')}\nDurée : ${data.get('duration')}\nNom : ${data.get('name')}\nTéléphone : ${data.get('phone')}`);
});

document.querySelector('[data-contact-form]').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  openWhatsapp(`Bonjour Appart by Japhet, je souhaite obtenir des informations.\n\nNom : ${data.get('name')}\nTéléphone : ${data.get('phone')}\nBesoin : ${data.get('need')}\nMessage : ${data.get('message')}`);
});

const filters = document.querySelectorAll('[data-filter]');
const listings = document.querySelectorAll('[data-category]');
filters.forEach((filter) => filter.addEventListener('click', () => {
  filters.forEach((item) => item.classList.toggle('active', item === filter));
  const category = filter.dataset.filter;
  listings.forEach((listing) => listing.classList.toggle('hidden-listing', category !== 'all' && listing.dataset.category !== category));
}));
