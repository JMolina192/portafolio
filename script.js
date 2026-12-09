'use strict';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const navigationLinks = [...navigation.querySelectorAll('a')];

function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menú');
}

menuButton.addEventListener('click', () => {
  const opened = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
  menuButton.setAttribute('aria-label', opened ? 'Cerrar menú' : 'Abrir menú');
});

navigationLinks.forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});

// Resaltar el enlace de la sección que se está leyendo.
const sections = navigationLinks.map(link => document.querySelector(link.hash));
function updateNavigation() {
  const position = window.scrollY + 135;
  let active = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top + window.scrollY <= position) active = section;
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) active = sections.at(-1);
  navigationLinks.forEach(link => {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

// Copiar el correo sin necesidad de un formulario ni servidor.
const copyButton = document.querySelector('#copy-email');
const copyStatus = document.querySelector('#copy-status');
copyButton.addEventListener('click', async () => {
  const email = document.querySelector('.email-row a').getAttribute('href').slice(7);
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = 'Correo copiado.';
  } catch {
    copyStatus.textContent = 'No se pudo copiar automáticamente. Selecciona el correo para copiarlo.';
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();
