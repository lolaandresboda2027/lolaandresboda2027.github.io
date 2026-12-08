'use strict';
(() => {
  const toggle = document.getElementById('music-toggle');
  if (!toggle) return;
  const audio = document.getElementById('music-audio');
  const label = toggle.querySelector('.music-button-label');
  const status = document.getElementById('music-status');
  let starting = false;
  function state(playing, message) {
    toggle.setAttribute('aria-pressed', String(playing));
    label.textContent = playing ? 'Pausar' : 'Escuchar';
    toggle.setAttribute('aria-label', playing ? 'Pausar Bonito, Bonito de Thiago Navarro Music' : 'Escuchar Bonito, Bonito de Thiago Navarro Music');
    status.textContent = message;
  }
  toggle.addEventListener('click', async () => {
    if (starting) return;
    if (!audio.paused) { audio.pause(); return; }
    starting = true;
    toggle.disabled = true;
    status.textContent = 'Preparando la música…';
    try { await audio.play(); }
    catch { state(false, 'No se ha podido cargar la música. Inténtalo de nuevo.'); }
    finally { starting = false; toggle.disabled = false; }
  });
  audio.addEventListener('playing', () => state(true, 'Sonando · fragmento de Spotify'));
  audio.addEventListener('pause', () => { if (!audio.ended) state(false, 'En pausa.'); });
  audio.addEventListener('ended', () => state(false, '¿Otra vez? · Fragmento de Spotify'));
  audio.addEventListener('error', () => { starting = false; toggle.disabled = false; state(false, 'No se ha podido cargar la música. Inténtalo de nuevo.'); });
})();
