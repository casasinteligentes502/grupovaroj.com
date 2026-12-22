(() => {
  'use strict';
  const button = document.querySelector('.sound-control');
  const film = document.getElementById('hero-film');
  const toggle = document.querySelector('.hero-toggle');
  const audio = new Audio();
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0.65;
  audio.src = 'assets/audio/chiapanecas-marimba.mp3';
  let enabled = true, unavailable = false, pending = false;
  const t = (es,en) => document.documentElement.lang.startsWith('en') ? en : es;
  function update() {
    const playing = !audio.paused;
    const label = unavailable ? t('Música aún no disponible','Music not yet available') : playing ? t('Desactivar música','Turn music off') : t('Activar música','Turn music on');
    button.title = label;
    button.setAttribute('aria-label',label);
    button.setAttribute('aria-pressed',String(playing));
    button.querySelector('.music-label').textContent = unavailable ? t('Sin audio','No audio') : playing ? t('Silenciar','Mute') : t('Sonido','Sound');
  }
  function sync() {
    if (!enabled || unavailable || film.paused || document.hidden) { audio.pause(); update(); return; }
    if (!audio.paused || pending) return;
    pending = true;
    audio.play().catch(e => { if (e.name === 'NotSupportedError') unavailable = true; }).finally(() => { pending = false; if (!enabled || film.paused || document.hidden) audio.pause(); update(); });
  }
  audio.addEventListener('error', () => { unavailable = true; update(); });
  audio.addEventListener('playing',update);
  audio.addEventListener('pause',update);
  button.addEventListener('click', () => {
    if (unavailable) { unavailable = false; audio.load(); enabled = true; }
    else if (!audio.paused) enabled = false;
    else enabled = true;
    if (enabled && film.paused) toggle.click();
    sync();
  });
  film.addEventListener('playing',sync);
  film.addEventListener('pause',sync);
  film.addEventListener('ended',sync);
  toggle.addEventListener('click',sync);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pagehide',() => audio.pause());
  new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  const unlock = () => { if (enabled && !film.paused && !document.hidden) sync(); };
  document.addEventListener('click', unlock);
  document.addEventListener('keydown', unlock);
  update(); sync();
})();
