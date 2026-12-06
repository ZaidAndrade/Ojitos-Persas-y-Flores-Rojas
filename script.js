const loginScreen = document.querySelector('#login-screen');
const giftScreen = document.querySelector('#gift-screen');
const loginForm = document.querySelector('#login-form');
const loginError = document.querySelector('#login-error');
const usernameInput = document.querySelector('#username');
const passwordInput = document.querySelector('#password');
const autofillLoginButton = document.querySelector('#autofill-login');
const revealPasswordButton = document.querySelector('#reveal-password');
const bouquetStage = document.querySelector('#bouquet-stage');
const receiveButton = document.querySelector('#receive-button');
const personalizationDialog = document.querySelector('#personalize-dialog');
const personalizationForm = document.querySelector('#personalize-form');
const copyLinkButton = document.querySelector('#copy-link');
const copyStatus = document.querySelector('#copy-status');
const soundToggle = document.querySelector('#sound-toggle');
const petalsField = document.querySelector('#petal-field');
const bgMusic = document.querySelector('#bg-music');
const MUSIC_VOLUME = 0.65;
const MUSIC_FADE_DURATION = 700;
let musicFadeFrame;
let toastTimer;
let petalResizeTimer;
let bouquetOpened = false;
bgMusic.volume = MUSIC_VOLUME;

function showGift() {
  loginScreen.classList.add('is-hidden');
  loginScreen.setAttribute('aria-hidden', 'true');
  giftScreen.classList.remove('is-hidden');
  giftScreen.setAttribute('aria-hidden', 'false');
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

function makePetals() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targetCount = reducedMotion ? 0 : window.innerWidth < 768 ? 25 : 45;
  const existingPetals = petalsField.querySelectorAll('.ambient-petal');
  existingPetals.forEach((petal, index) => {
    if (index >= targetCount) petal.remove();
  });

  for (let index = petalsField.querySelectorAll('.ambient-petal').length; index < targetCount; index += 1) {
    const petal = document.createElement('span');
    const size = 7 + Math.random() * 10;
    petal.className = 'petal ambient-petal';
    petal.style.left = `${Math.random() * 100}%`;
    configurePetal(petal, size, 14 + Math.random() * 13, -Math.random() * 25, 85, .3 + Math.random() * .4);
    petalsField.append(petal);
  }
}

function configurePetal(petal, size, duration, delay, drift, opacity) {
  const direction = Math.random() < .5 ? -1 : 1;
  petal.style.setProperty('--size', `${size}px`);
  petal.style.setProperty('--duration', `${duration}s`);
  petal.style.setProperty('--delay', `${delay}s`);
  petal.style.setProperty('--drift', `${Math.random() * drift * 2 - drift}px`);
  petal.style.setProperty('--sway-a', `${Math.random() * 48 - 24}px`);
  petal.style.setProperty('--sway-b', `${Math.random() * 48 - 24}px`);
  petal.style.setProperty('--sway-c', `${Math.random() * 48 - 24}px`);
  petal.style.setProperty('--turn-a', `${direction * (75 + Math.random() * 45)}deg`);
  petal.style.setProperty('--turn-b', `${direction * (165 + Math.random() * 55)}deg`);
  petal.style.setProperty('--turn-c', `${direction * (260 + Math.random() * 55)}deg`);
  petal.style.setProperty('--spin', `${direction * (350 + Math.random() * 100)}deg`);
  petal.style.setProperty('--burst-x', `${Math.random() * 84 - 42}vw`);
  petal.style.setProperty('--burst-y', `${Math.random() * 25 - 17}vh`);
  petal.style.setProperty('--blur', `${Math.random() > .72 ? .7 : 0}px`);
  petal.style.setProperty('--opacity', opacity);
}

function applySharedDetails() {
  const params = new URLSearchParams(window.location.search);
  const recipient = params.get('para')?.trim();
  const sender = params.get('de')?.trim();
  const message = params.get('msg')?.trim();
  if (recipient) document.querySelector('#recipient-name').textContent = recipient;
  if (sender) document.querySelector('#sender-name').textContent = sender;
  if (message) document.querySelector('#letter-message').textContent = message;
  document.querySelector('#share-recipient').value = recipient || '';
  document.querySelector('#share-sender').value = sender || '';
  document.querySelector('#share-message').value = message || '';
}

function openGift() {
  showGift();
  window.sessionStorage.setItem('flowers-unlocked', 'true');
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = usernameInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  if (username === 'preciosa' && password === '123') {
    loginError.textContent = '';
    startBackgroundMusic();
    loginScreen.classList.add('fade-out');
    window.setTimeout(openGift, 470);
    return;
  }

  loginError.textContent = 'Ups, pista: eres tú y la clave más fácil del mundo ❤️';
  loginError.classList.remove('shake');
  void loginError.offsetWidth;
  loginError.classList.add('shake');
  passwordInput.select();
});

autofillLoginButton.addEventListener('click', () => {
  usernameInput.value = 'preciosa';
  passwordInput.value = '123';
  loginForm.requestSubmit();
});

revealPasswordButton.addEventListener('click', () => {
  const showing = passwordInput.type === 'text';
  passwordInput.type = showing ? 'password' : 'text';
  revealPasswordButton.setAttribute('aria-label', showing ? 'Mostrar contraseña' : 'Ocultar contraseña');
  revealPasswordButton.title = showing ? 'Mostrar contraseña' : 'Ocultar contraseña';
});

receiveButton.addEventListener('click', () => {
  startBackgroundMusic();
  bouquetOpened = true;
  bouquetStage.classList.add('is-open');
  bouquetStage.setAttribute('aria-hidden', 'false');
  receiveButton.classList.add('is-hidden');
  makeCelebrationPetals();
});

function makeCelebrationPetals() {
  const count = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 28;
  for (let index = 0; index < count; index += 1) {
    const petal = document.createElement('span');
    const size = 8 + Math.random() * 11;
    petal.className = 'petal celebration-petal';
    petal.style.top = '50%';
    petal.style.left = '50%';
    configurePetal(petal, size, 4.5 + Math.random() * 2, Math.random() * .6, 42, .65 + Math.random() * .3);
    petalsField.append(petal);
    window.setTimeout(() => petal.remove(), 7500);
  }
}

document.querySelector('#logout-button').addEventListener('click', () => {
  window.sessionStorage.removeItem('flowers-unlocked');
  pauseBackgroundMusic(true);
  giftScreen.classList.add('is-hidden');
  giftScreen.setAttribute('aria-hidden', 'true');
  loginScreen.classList.remove('is-hidden', 'fade-out');
  loginScreen.setAttribute('aria-hidden', 'false');
  usernameInput.focus();
});

document.querySelector('#personalize-button').addEventListener('click', () => {
  copyLinkButton.classList.add('is-hidden');
  copyStatus.textContent = '';
  personalizationDialog.showModal();
});

document.querySelector('#close-dialog').addEventListener('click', () => personalizationDialog.close());
personalizationDialog.addEventListener('click', (event) => {
  if (event.target === personalizationDialog) personalizationDialog.close();
});

personalizationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(personalizationForm);
  const shareUrl = new URL(window.location.href);
  shareUrl.search = '';
  shareUrl.searchParams.set('para', String(formData.get('para') || '').trim());
  shareUrl.searchParams.set('de', String(formData.get('de') || '').trim());
  shareUrl.searchParams.set('msg', String(formData.get('msg') || '').trim());
  window.history.replaceState({}, '', shareUrl);
  applySharedDetails();
  copyLinkButton.dataset.url = shareUrl.toString();
  copyLinkButton.classList.remove('is-hidden');
  copyStatus.textContent = 'Tu enlace ya está listo para compartir.';
});

copyLinkButton.addEventListener('click', async () => {
  const shareUrl = copyLinkButton.dataset.url || window.location.href;
  try {
    await navigator.clipboard.writeText(shareUrl);
    copyStatus.textContent = 'Enlace copiado. ¡Que florezca la sorpresa!';
  } catch {
    copyStatus.textContent = 'No se pudo copiar automáticamente. Mantén pulsado el enlace de la barra del navegador para copiarlo.';
    showToast('El enlace ya está actualizado en la barra del navegador.');
  }
});

function setMusicControlState(isPlaying) {
  soundToggle.setAttribute('aria-pressed', String(isPlaying));
  soundToggle.setAttribute('aria-label', `${isPlaying ? 'Pausar' : 'Reproducir'} Ojitos Persas`);
  soundToggle.title = `${isPlaying ? 'Pausar' : 'Reproducir'} Ojitos Persas`;
}

function fadeMusicTo(targetVolume, onComplete) {
  window.cancelAnimationFrame(musicFadeFrame);
  const startingVolume = bgMusic.volume;
  const startedAt = performance.now();

  function animateVolume(now) {
    const progress = Math.min((now - startedAt) / MUSIC_FADE_DURATION, 1);
    const easedProgress = progress * (2 - progress);
    bgMusic.volume = startingVolume + (targetVolume - startingVolume) * easedProgress;
    if (progress < 1) {
      musicFadeFrame = window.requestAnimationFrame(animateVolume);
      return;
    }
    musicFadeFrame = undefined;
    onComplete?.();
  }

  musicFadeFrame = window.requestAnimationFrame(animateVolume);
}

function startBackgroundMusic() {
  window.cancelAnimationFrame(musicFadeFrame);
  if (!bgMusic.paused) {
    setMusicControlState(true);
    fadeMusicTo(MUSIC_VOLUME);
    return;
  }

  bgMusic.volume = 0;
  const playback = bgMusic.play();
  if (playback && typeof playback.then === 'function') {
    playback.then(() => {
      setMusicControlState(true);
      fadeMusicTo(MUSIC_VOLUME);
    }).catch(() => {
      setMusicControlState(false);
      bgMusic.volume = MUSIC_VOLUME;
      showToast('No se pudo reproducir la música en este navegador.');
    });
    return;
  }

  setMusicControlState(true);
  fadeMusicTo(MUSIC_VOLUME);
}

function pauseBackgroundMusic(immediate = false) {
  window.cancelAnimationFrame(musicFadeFrame);
  musicFadeFrame = undefined;
  setMusicControlState(false);
  const pause = () => {
    bgMusic.pause();
    bgMusic.volume = MUSIC_VOLUME;
  };

  if (immediate || bgMusic.paused) {
    pause();
    return;
  }

  fadeMusicTo(0, pause);
}

soundToggle.addEventListener('click', () => {
  if (soundToggle.getAttribute('aria-pressed') === 'true') {
    pauseBackgroundMusic();
    return;
  }
  startBackgroundMusic();
});

applySharedDetails();
makePetals();
window.addEventListener('resize', () => {
  window.clearTimeout(petalResizeTimer);
  petalResizeTimer = window.setTimeout(makePetals, 120);
});
if (window.sessionStorage.getItem('flowers-unlocked') === 'true') showGift();
