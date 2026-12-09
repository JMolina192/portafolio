'use strict';

const translations = {
  "Saltar al contenido": "Skip to content",
  "Inicio": "Home",
  "Sobre mí": "About me",
  "Habilidades": "Skills",
  "Proyectos": "Projects",
  "Contacto": "Contact",
  "PORTAFOLIO PERSONAL · DESARROLLO DE SOFTWARE": "PERSONAL PORTFOLIO · SOFTWARE DEVELOPMENT",
  "Hola, soy": "Hi, I'm",
  "Ingeniería de Sistemas": "Systems Engineering",
  "Me apasiona la tecnología, la programación y el aprendizaje continuo. Estoy construyendo mi camino como desarrollador de software, transformando conocimientos en proyectos funcionales.": "I'm passionate about technology, programming and lifelong learning. I'm building my path as a software developer by turning knowledge into functional projects.",
  "Ver mis proyectos": "View my projects",
  "Contactarme": "Contact me",
  "perfil.js": "profile.js",
  "nombre:": "name:",
  "enfoque:": "focus:",
  "estado:": "status:",
  "\"Aprendiendo\"": "\"Learning\"",
  "En constante formación": "Always learning",
  "Proyectos de aprendizaje": "Learning projects",
  "Tecnologías y herramientas": "Technologies and tools",
  "Objetivo: seguir creciendo": "Goal: keep growing",
  "SOBRE MÍ": "ABOUT ME",
  "Aprender, crear": "Learn, create",
  "y": "and",
  "mejorar.": "improve.",
  "Mi formación combina el interés por los sistemas, la lógica de programación y el desarrollo de soluciones digitales.": "My education combines an interest in systems, programming logic and building digital solutions.",
  "Soy Jean Molina, estudiante de Ingeniería de Sistemas y aprendiz de Análisis y Desarrollo de Software (ADSO). Me interesa comprender cómo funcionan las aplicaciones y desarrollar soluciones que sean útiles, organizadas y fáciles de usar.": "I'm Jean Molina, a Systems Engineering student and Software Analysis and Development (ADSO) trainee. I'm interested in understanding how applications work and building useful, organized and easy-to-use solutions.",
  "Actualmente estoy fortaleciendo mis conocimientos en programación, desarrollo web, bases de datos y control de versiones. Mi objetivo es seguir creciendo como profesional mediante la práctica, la curiosidad y el aprendizaje constante.": "I'm currently strengthening my knowledge of programming, web development, databases and version control. My goal is to grow professionally through practice, curiosity and continuous learning.",
  "FORMACIÓN": "EDUCATION",
  "Formación académica": "Academic studies",
  "Análisis y Desarrollo de Software (ADSO)": "Software Analysis and Development (ADSO)",
  "Aprendiz de desarrollo de software": "Software development trainee",
  "HABILIDADES": "SKILLS",
  "Mi caja de herramientas": "My toolkit",
  "Tecnologías que utilizo y sigo aprendiendo durante mi formación.": "Technologies I use and continue to learn during my studies.",
  "Programación y lógica": "Programming and logic",
  "Interactividad web": "Web interactivity",
  "Estructura web": "Web structure",
  "Diseño y estilos": "Design and styling",
  "Bases de datos": "Databases",
  "Control de versiones": "Version control",
  "PROYECTOS": "PROJECTS",
  "Del código a la práctica": "From code to practice",
  "Una selección de los proyectos desarrollados durante mi proceso de aprendizaje.": "A selection of projects developed throughout my learning journey.",
  "Calculadora sencilla": "Basic calculator",
  "Aplicación web para realizar sumas, restas, multiplicaciones y divisiones, con validación de datos.": "Web application for addition, subtraction, multiplication and division, with input validation.",
  "Calculadora matemática": "Math calculator",
  "Resolución de ejercicios matemáticos con fórmulas, procedimiento paso a paso y resultados.": "Solves mathematical exercises with formulas, step-by-step procedures and results.",
  "MI PRIMERA WEB": "MY FIRST WEBSITE",
  "Mi primera web: Halo": "My first website: Halo",
  "Proyecto de página web temática sobre Halo, realizado como parte de mi aprendizaje de desarrollo web.": "A Halo-themed website created as part of my web development studies.",
  "PORTAFOLIO PERSONAL": "PERSONAL PORTFOLIO",
  "Portafolio personal": "Personal portfolio",
  "Sitio web personal que reúne mi perfil profesional, formación, habilidades, proyectos de desarrollo y datos de contacto.": "Personal website bringing together my professional profile, education, skills, development projects and contact details.",
  "Ver página": "View website",
  "Ver repositorio": "View repository",
  "Explorar todos mis repositorios en GitHub": "Explore all my repositories on GitHub",
  "CONTACTO": "CONTACT",
  "Hablemos": "Let's talk",
  "Estoy abierto a aprender, compartir conocimientos y conectar con personas interesadas en la tecnología y el desarrollo de software.": "I'm open to learning, sharing knowledge and connecting with people interested in technology and software development.",
  "Correo electrónico": "Email",
  "Portafolio personal · HTML, CSS y JavaScript": "Personal portfolio · HTML, CSS and JavaScript",
  "Volver arriba ↑": "Back to top ↑",
  "Jean Molina, inicio": "Jean Molina, home",
  "Navegación principal": "Main navigation",
  "Resumen del portafolio": "Portfolio overview",
  "Preferencias del sitio": "Site preferences",
  "Copiar dirección de correo": "Copy email address",
  "Copiar correo": "Copy email",
  "Jean Molina | Portafolio de desarrollo de software": "Jean Molina | Software development portfolio",
  "Portafolio de Jean Molina, estudiante de Ingeniería de Sistemas y aprendiz de Análisis y Desarrollo de Software. Proyectos, habilidades y contacto.": "Jean Molina's portfolio, Systems Engineering student and Software Analysis and Development trainee. Projects, skills and contact.",
  "Abrir menú": "Open menu",
  "Cerrar menú": "Close menu",
  "Correo copiado.": "Email copied.",
  "No se pudo copiar automáticamente. Selecciona el correo para copiarlo.": "Could not copy automatically. Select the email address to copy it.",
  "Sonido": "Sound",
  "Activar sonido ambiental": "Enable ambient sound",
  "Desactivar sonido ambiental": "Disable ambient sound",
  "Sonido ambiental activado.": "Ambient sound enabled.",
  "Sonido ambiental desactivado.": "Ambient sound disabled.",
  "El navegador no pudo iniciar el sonido.": "The browser could not start the sound.",
  "Ver página de Calculadora sencilla": "View website for Basic calculator",
  "Ver repositorio de Calculadora sencilla": "View repository for Basic calculator",
  "Ver página de Calculadora matemática": "View website for Math calculator",
  "Ver repositorio de Calculadora matemática": "View repository for Math calculator",
  "Ver página de Mi primera web: Halo": "View website for My first website: Halo",
  "Ver repositorio de Mi primera web: Halo": "View repository for My first website: Halo",
  "Ver página de Portafolio personal": "View website for Personal portfolio",
  "Ver repositorio de Portafolio personal": "View repository for Personal portfolio"
};
let language = 'es';
const tr = text => language === 'en' ? (translations[text] ?? text) : text;
let copyMessage = '';


const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const navigationLinks = [...navigation.querySelectorAll('a')];

function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', tr('Abrir menú'));
}

menuButton.addEventListener('click', () => {
  const opened = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
  menuButton.setAttribute('aria-label', tr(opened ? 'Cerrar menú' : 'Abrir menú'));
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
    copyMessage = 'Correo copiado.';
    copyStatus.textContent = tr(copyMessage);
  } catch {
    copyMessage = 'No se pudo copiar automáticamente. Selecciona el correo para copiarlo.';
    copyStatus.textContent = tr(copyMessage);
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();


// Traducción de nodos de texto y atributos, sin reconstruir el DOM ni perder sus eventos.
const languageButton = document.querySelector('#language-toggle');
const languageCode = document.querySelector('#language-code');
const soundButton = document.querySelector('#sound-toggle');
const soundLabel = document.querySelector('#sound-label');
const soundStatus = document.querySelector('#sound-status');
const translatableText = [];
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (textWalker.nextNode()) {
  const node = textWalker.currentNode;
  const original = node.nodeValue;
  const key = original.trim();
  if (Object.hasOwn(translations, key) && !node.parentElement.closest('.site-tools, #sound-status, #copy-status')) {
    translatableText.push({ node, original, key });
  }
}
const translatableAttrs = [];
document.querySelectorAll('[aria-label], [title], meta[name="description"]').forEach(element => {
  if (element === menuButton || element.closest('.site-tools')) return;
  for (const attr of ['aria-label', 'title', 'content']) {
    const key = element.getAttribute(attr);
    if (key && Object.hasOwn(translations, key)) translatableAttrs.push({ element, attr, key });
  }
});
const spanishTitle = document.title;
let soundEnabled = false;
let soundMessage = '';
function updateSoundUI() {
  const label = tr(soundEnabled ? 'Desactivar sonido ambiental' : 'Activar sonido ambiental');
  soundButton.setAttribute('aria-pressed', String(soundEnabled));
  soundButton.setAttribute('aria-label', label);
  soundButton.title = label;
  const audioError = soundMessage === 'El navegador no pudo iniciar el sonido.';
  soundLabel.textContent = audioError ? '!' : (soundEnabled ? (language === 'es' ? 'Sonido ON' : 'Sound ON') : (language === 'es' ? 'Sonido OFF' : 'Sound OFF'));
  if (audioError) soundButton.title = tr(soundMessage);
  soundStatus.textContent = soundMessage ? tr(soundMessage) : '';
}
function setLanguage(next) {
  language = next === 'en' ? 'en' : 'es';
  document.documentElement.lang = language;
  for (const { node, original, key } of translatableText) {
    node.nodeValue = language === 'es' ? original : original.replace(key, translations[key]);
  }
  for (const { element, attr, key } of translatableAttrs) element.setAttribute(attr, tr(key));
  document.title = tr(spanishTitle);
  languageCode.textContent = language === 'es' ? 'EN' : 'ES';
  const targetLabel = language === 'es' ? 'Switch to English' : 'Cambiar a español';
  languageButton.title = targetLabel;
  languageButton.setAttribute('aria-label', targetLabel);
  menuButton.setAttribute('aria-label', tr(navigation.classList.contains('open') ? 'Cerrar menú' : 'Abrir menú'));
  if (copyMessage) copyStatus.textContent = tr(copyMessage);
  updateSoundUI();
  try { localStorage.setItem('portfolio-language', language); } catch {}
}
languageButton.addEventListener('click', () => setLanguage(language === 'es' ? 'en' : 'es'));
let savedLanguage = 'es';
try { savedLanguage = localStorage.getItem('portfolio-language') || 'es'; } catch {}
setLanguage(savedLanguage);

// Night Circuit: groove instrumental original, sin grabaciones ni melodías externas.
let audioContext, masterGain, musicBus, noiseBuffer;
let musicTimer, suspendTimer, nextBeat, step = 0;
let soundStarting = false;
const beatDuration = 60 / 92;
const chords = [
  { root: 38, fifth: 45, notes: [53, 57, 60, 64], lead: [69, 72, 76, 74] },
  { root: 43, fifth: 50, notes: [53, 57, 59, 64], lead: [71, 69, 76, 74] },
  { root: 36, fifth: 43, notes: [52, 55, 59, 62], lead: [67, 71, 74, 72] },
  { root: 45, fifth: 40, notes: [52, 55, 60, 64], lead: [76, 72, 69, 67] }
];
const hz = midi => 440 * 2 ** ((midi - 69) / 12);

function createAmbience() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) throw new Error('Web Audio API unavailable');
  audioContext = new Audio();
  masterGain = audioContext.createGain();
  masterGain.gain.value = 0;
  musicBus = audioContext.createGain();
  const compressor = audioContext.createDynamicsCompressor();
  compressor.threshold.value = -16;
  compressor.ratio.value = 3;
  musicBus.connect(compressor).connect(masterGain).connect(audioContext.destination);
  noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate, audioContext.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
}

function playNote(note, time, length, level, type = 'triangle', cutoff = 1700) {
  const osc = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  const filter = audioContext.createBiquadFilter();
  osc.type = type;
  osc.frequency.value = hz(note);
  filter.type = 'lowpass';
  filter.frequency.value = cutoff;
  const attack = Math.min(.025, length / 4);
  envelope.gain.setValueAtTime(0.0001, time);
  envelope.gain.exponentialRampToValueAtTime(level, time + attack);
  envelope.gain.exponentialRampToValueAtTime(0.0001, time + length);
  osc.connect(filter).connect(envelope).connect(musicBus);
  osc.start(time);
  osc.stop(time + length + .015);
}

function kick(time) {
  const osc = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  osc.frequency.setValueAtTime(115, time);
  osc.frequency.exponentialRampToValueAtTime(45, time + .12);
  envelope.gain.setValueAtTime(.22, time);
  envelope.gain.exponentialRampToValueAtTime(.0001, time + .19);
  osc.connect(envelope).connect(musicBus);
  osc.start(time); osc.stop(time + .2);
}

function percussion(time, level, cutoff, length) {
  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const envelope = audioContext.createGain();
  source.buffer = noiseBuffer;
  filter.type = 'bandpass';
  filter.frequency.value = cutoff;
  filter.Q.value = .8;
  envelope.gain.setValueAtTime(level, time);
  envelope.gain.exponentialRampToValueAtTime(.0001, time + length);
  source.connect(filter).connect(envelope).connect(musicBus);
  source.start(time); source.stop(time + length + .01);
}

function scheduleStep(time, index) {
  const position = index % 8;
  const chord = chords[Math.floor(index / 8) % chords.length];
  if (position === 0 || position === 4) kick(time);
  if (position === 2 || position === 6) percussion(time, .12, 1600, .11);
  percussion(time, position % 2 ? .045 : .025, 6500, .055);
  if ([0, 3, 4, 7].includes(position)) {
    const note = position === 3 ? chord.fifth : position === 7 ? chord.root + 12 : chord.root;
    playNote(note, time, beatDuration * .48, .27, 'triangle', 850);
  }
  if (position === 1 || position === 5) {
    chord.notes.forEach(note => playNote(note, time, beatDuration * 1.3, .045, 'triangle', 1250));
  }
  if (position === 2 || position === 6) {
    const note = chord.lead[(Math.floor(index / 32) % 2) * 2 + (position === 6 ? 1 : 0)];
    playNote(note, time + .025, beatDuration * .65, .065, 'sine', 2400);
  }
}

function scheduleMusic() {
  if (!soundEnabled || audioContext.state !== 'running') return;
  // Avoid bursts of old beats if the browser throttles background timers.
  if (nextBeat < audioContext.currentTime - .1) nextBeat = audioContext.currentTime + .04;
  while (nextBeat < audioContext.currentTime + .16) {
    scheduleStep(nextBeat, step++);
    nextBeat += beatDuration / 2;
  }
}

soundButton.addEventListener('click', async () => {
  if (soundStarting) return;
  soundStarting = true;
  soundButton.disabled = true;
  clearTimeout(suspendTimer);
  try {
    if (!soundEnabled) {
      if (!audioContext || audioContext.state === 'closed') createAmbience();
      await audioContext.resume();
      if (audioContext.state !== 'running') throw new Error('Audio not running');
      const now = audioContext.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(.55, now, .09);
      soundEnabled = true;
      soundMessage = 'Sonido ambiental activado.';
      nextBeat = now + .025;
      step = 0;
      scheduleMusic();
      clearInterval(musicTimer);
      musicTimer = setInterval(scheduleMusic, 45);
    } else {
      soundEnabled = false;
      clearInterval(musicTimer);
      masterGain.gain.cancelScheduledValues(audioContext.currentTime);
      masterGain.gain.setTargetAtTime(0, audioContext.currentTime, .06);
      soundMessage = 'Sonido ambiental desactivado.';
      suspendTimer = setTimeout(() => {
        if (!soundEnabled && audioContext.state === 'running') audioContext.suspend().catch(() => {});
      }, 450);
    }
  } catch (error) {
    soundEnabled = false;
    clearInterval(musicTimer);
    if (masterGain && audioContext) masterGain.gain.setTargetAtTime(0, audioContext.currentTime, .03);
    soundMessage = 'El navegador no pudo iniciar el sonido.';
    console.warn('Portfolio audio:', error);
  } finally {
    soundStarting = false;
    soundButton.disabled = false;
    updateSoundUI();
  }
});

// Rastro tecnológico. No captura clics; se desactiva en pantallas táctiles y movimiento reducido.
const trailCanvas = document.querySelector('#cursor-trail');
const trailCtx = trailCanvas.getContext('2d');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const pointer = matchMedia('(any-pointer: fine)');
let particles = [], trailFrame = 0, lastPoint = null, lastPaint = 0;
function resizeTrail() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  trailCanvas.width = Math.round(innerWidth * dpr);
  trailCanvas.height = Math.round(innerHeight * dpr);
  trailCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function clearTrail() {
  particles = []; lastPoint = null;
  cancelAnimationFrame(trailFrame); trailFrame = 0; lastPaint = 0;
  trailCtx.clearRect(0, 0, innerWidth, innerHeight);
}
function drawTrail(time) {
  const delta = Math.min((time - (lastPaint || time)) / 16.67, 3);
  lastPaint = time;
  trailCtx.clearRect(0, 0, innerWidth, innerHeight);
  particles = particles.filter(p => time - p.born < p.life);
  for (const p of particles) {
    const opacity = Math.max(0, 1 - (time - p.born) / p.life);
    p.x += p.vx * delta; p.y += p.vy * delta;
    trailCtx.globalAlpha = opacity * .75;
    trailCtx.strokeStyle = p.color;
    trailCtx.fillStyle = p.color;
    trailCtx.shadowColor = p.color;
    trailCtx.shadowBlur = 8;
    if (p.square) {
      trailCtx.strokeRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    } else {
      trailCtx.fillRect(p.x, p.y, p.size, p.size);
    }
    trailCtx.shadowBlur = 0;
  }
  trailCtx.globalAlpha = 1;
  if (particles.length) trailFrame = requestAnimationFrame(drawTrail);
  else { trailFrame = 0; lastPaint = 0; }
}
function emitTrail(event) {
  if (motion.matches || !pointer.matches || event.pointerType === 'touch') return;
  const x = event.clientX, y = event.clientY;
  if (lastPoint && Math.hypot(x - lastPoint.x, y - lastPoint.y) < 8) return;
  const now = performance.now();
  lastPoint = {x, y};
  for (let i = 0; i < 2; i++) {
    particles.push({ x: x + (Math.random() - .5) * 5, y: y + (Math.random() - .5) * 5,
      vx: (Math.random() - .5) * .7, vy: -.25 - Math.random() * .5,
      born: now, life: 350 + Math.random() * 260, size: 2 + Math.random() * 3,
      square: Math.random() > .5, color: i === 0 ? '#64e4c8' : '#9caeff' });
  }
  if (particles.length > 65) particles.splice(0, particles.length - 65);
  if (!trailFrame) trailFrame = requestAnimationFrame(drawTrail);
}
if (trailCtx) {
  resizeTrail();
  addEventListener('resize', resizeTrail);
  addEventListener('pointermove', emitTrail, { passive: true });
  addEventListener('pointerout', event => { if (!event.relatedTarget) lastPoint = null; });
  motion.addEventListener('change', clearTrail);
  pointer.addEventListener('change', clearTrail);
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearTrail(); });
}
