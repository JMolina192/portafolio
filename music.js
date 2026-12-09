'use strict';
(() => {
  const get = id => document.getElementById(id);
  const button = get('sound-toggle'), audio = get('background-audio'), label = get('sound-label'), status = get('sound-status');
  const panel = get('mini-player'), mini = get('player-show'), hide = get('player-minimize'), play = get('player-play'), stop = get('player-stop');
  const state = get('player-state'), progress = get('player-progress'), current = get('player-current'), duration = get('player-duration'), volume = get('player-volume'), volumeValue = get('player-volume-value');
  if (![button,audio,label,status,panel,mini,hide,play,stop,state,progress,current,duration,volume,volumeValue].every(Boolean)) return;
  audio.volume = .65;
  let enabled = false, minimized = false, pending = false, failed = false, errorTimer;
  const time = value => Number.isFinite(value) && value >= 0 ? Math.floor(value / 60) + ':' + String(Math.floor(value % 60)).padStart(2, '0') : '--:--';
  function syncProgress() {
    const valid = Number.isFinite(audio.duration) && audio.duration > 0;
    progress.disabled = !valid;
    progress.value = valid ? Math.round(audio.currentTime / audio.duration * 1000) : 0;
    progress.style.setProperty('--fill', (Number(progress.value) / 10) + '%');
    current.textContent = time(audio.currentTime);
    duration.textContent = valid ? time(audio.duration) : '--:--';
    progress.setAttribute('aria-valuetext', current.textContent + ' / ' + duration.textContent);
  }
  function sync() {
    const en = document.documentElement.lang === 'en';
    const playing = enabled && !audio.paused && !audio.ended && !failed;
    const text = en ? (enabled ? 'Turn background music off' : 'Turn background music on') : (enabled ? 'Apagar música de fondo' : 'Activar música de fondo');
    label.textContent = enabled ? 'ON' : 'OFF';
    button.setAttribute('aria-pressed', String(enabled));
    button.setAttribute('aria-label', text);
    button.title = text;
    panel.hidden = !enabled || minimized;
    mini.hidden = !enabled || !minimized;
    panel.classList.toggle('is-playing', playing);
    state.textContent = en ? (playing ? 'Now playing' : 'Paused') : (playing ? 'Reproduciendo' : 'En pausa');
    const playText = en ? (playing ? 'Pause music' : 'Play music') : (playing ? 'Pausar música' : 'Reproducir música');
    play.setAttribute('aria-label', playText);
    play.title = playText;
    status.textContent = failed ? (en ? 'Audio unavailable. Please try again.' : 'Audio no disponible. Inténtalo de nuevo.') : '';
    status.classList.toggle('audio-error', failed);
    syncProgress();
  }
  function showError() {
    enabled = false; failed = true;
    audio.pause(); sync();
    clearTimeout(errorTimer);
    errorTimer = setTimeout(() => { failed = false; sync(); }, 6000);
  }
  async function start() {
    if (pending) return;
    pending = true; failed = false;
    clearTimeout(errorTimer);
    try {
      if (audio.error) audio.load();
      await audio.play();
      enabled = true; minimized = false;
    } catch { showError(); }
    finally { pending = false; sync(); }
  }
  function turnOff() { enabled = false; minimized = false; audio.pause(); sync(); }
  button.addEventListener('click', () => { if (pending) return; enabled ? turnOff() : start(); });
  play.addEventListener('click', async () => {
    if (!audio.paused) audio.pause();
    else { try { await audio.play(); } catch { showError(); } }
    sync();
  });
  stop.addEventListener('click', () => { turnOff(); button.focus(); });
  hide.addEventListener('click', () => { minimized = true; sync(); mini.focus(); });
  mini.addEventListener('click', () => { minimized = false; sync(); hide.focus(); });
  progress.addEventListener('input', () => { if (!progress.disabled) audio.currentTime = Number(progress.value) / 1000 * audio.duration; syncProgress(); });
  volume.addEventListener('input', () => { audio.volume = Number(volume.value) / 100; volumeValue.textContent = volume.value + '%'; volume.style.setProperty('--fill', volume.value + '%'); });
  volume.style.setProperty('--fill', '65%');
  for (const event of ['timeupdate','durationchange','loadedmetadata','seeking']) audio.addEventListener(event, syncProgress);
  for (const event of ['playing','pause','ended']) audio.addEventListener(event, sync);
  audio.addEventListener('error', showError);
  document.addEventListener('portfolio-language-change', sync);
  sync();
})();
