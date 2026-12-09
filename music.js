'use strict';
// Reproductor aislado: funciona independientemente del cursor, traducciones y menú.
(() => {
  const toggle = document.querySelector('#sound-toggle');
  const hero = document.querySelector('#hero-music-link');
  const panel = document.querySelector('#music-panel');
  const frame = document.querySelector('#music-frame');
  const close = document.querySelector('#music-close');
  const label = document.querySelector('#sound-label');
  const status = document.querySelector('#sound-status');
  if (![toggle, hero, panel, frame, close, label, status].every(Boolean)) return;
  let opener = toggle;
  function sync() {
    const en = document.documentElement.lang === 'en';
    const opened = !panel.hidden;
    const text = en ? (opened ? 'Close player' : 'Open music player') : (opened ? 'Cerrar reproductor' : 'Abrir reproductor de música');
    label.textContent = en ? (opened ? 'Close music' : 'Music') : (opened ? 'Cerrar música' : 'Música');
    toggle.setAttribute('aria-pressed', String(opened));
    toggle.setAttribute('aria-expanded', String(opened));
    toggle.setAttribute('aria-label', text);
    toggle.title = text;
    status.textContent = opened ? (en ? 'Player opened. Press play to listen.' : 'Reproductor abierto. Pulsa reproducir para escuchar.') : '';
  }
  function stop(restoreFocus = false) {
    frame.replaceChildren();
    panel.hidden = true;
    sync();
    if (restoreFocus) opener.focus();
  }
  function open(source) {
    opener = source;
    if (!panel.hidden) { close.focus(); return; }
    panel.hidden = false;
    const player = document.createElement('iframe');
    player.src = 'https://www.youtube-nocookie.com/embed/Zi_XLOBDo_Y?autoplay=1&controls=1&playsinline=1&loop=1&playlist=Zi_XLOBDo_Y&rel=0';
    player.title = 'Michael Jackson — Billie Jean (Official Video)';
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.replaceChildren(player);
    sync();
    close.focus();
  }
  toggle.setAttribute('aria-controls', panel.id);
  toggle.addEventListener('click', () => panel.hidden ? open(toggle) : stop());
  hero.addEventListener('click', event => { event.preventDefault(); open(hero); });
  close.addEventListener('click', () => stop(true));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !panel.hidden) stop(true); });
  document.addEventListener('portfolio-language-change', sync);
  sync();
})();
