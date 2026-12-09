'use strict';
(() => {
  const button = document.querySelector('#sound-toggle');
  const audio = document.querySelector('#background-audio');
  const label = document.querySelector('#sound-label');
  const status = document.querySelector('#sound-status');
  if (![button, audio, label, status].every(Boolean)) return;
  audio.volume = 0.25;
  let pending = false, failed = false, errorTimer;
  function sync() {
    const en = document.documentElement.lang === 'en';
    const playing = !audio.paused && !audio.ended && !failed;
    const description = en ? (playing ? 'Pause background music' : 'Play background music') : (playing ? 'Pausar música de fondo' : 'Activar música de fondo');
    label.textContent = playing ? 'ON' : 'OFF';
    button.setAttribute('aria-pressed', String(playing));
    button.setAttribute('aria-label', description);
    button.title = description;
    status.textContent = failed ? (en ? 'Audio unavailable. Check that background.mp3 has been uploaded.' : 'Audio no disponible. Comprueba que background.mp3 esté subido.') : '';
    status.classList.toggle('audio-error', failed);
  }
  function showError() {
    failed = true;
    sync();
    clearTimeout(errorTimer);
    errorTimer = setTimeout(() => { failed = false; sync(); }, 6000);
  }
  button.addEventListener('click', async () => {
    if (pending) return;
    if (!audio.paused) { audio.pause(); return; }
    pending = true;
    failed = false;
    clearTimeout(errorTimer);
    try {
      if (audio.error) audio.load();
      await audio.play();
    } catch { showError(); }
    finally { pending = false; sync(); }
  });
  audio.addEventListener('playing', () => { failed = false; sync(); });
  audio.addEventListener('pause', sync);
  audio.addEventListener('ended', sync);
  audio.addEventListener('error', showError);
  document.addEventListener('portfolio-language-change', sync);
  sync();
})();
