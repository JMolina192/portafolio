'use strict';
(() => {
  const form = document.querySelector('#contact-form');
  const status = document.querySelector('#contact-status');
  if (!form || !status) return;
  let opened = false;
  function sync() {
    status.textContent = opened ? (document.documentElement.lang === 'en'
      ? 'Email draft requested. Review it and send it from your email application.'
      : 'Borrador solicitado. Revísalo y envíalo desde tu aplicación de correo.') : '';
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const sender = form.elements.email.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();
    const en = document.documentElement.lang === 'en';
    if (!subject || !message) {
      status.textContent = en ? 'Enter a subject and message.' : 'Escribe un asunto y un mensaje.';
      return;
    }
    const body = message + '\r\n\r\n' + (en ? 'Contact email: ' : 'Correo de contacto: ') + sender;
    const url = 'mailto:jean.molinahc@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    opened = true;
    sync();
    window.location.href = url;
  });
  document.addEventListener('portfolio-language-change', sync);
})();
