/* Oliva es la versión principal; las otras alternativas siguen disponibles por enlace. */
(() => {
  const params = new URLSearchParams(location.search);
  const requested = params.get('paleta');
  const palette = ['oliva', 'tomate', 'cobalto'].includes(requested) ? requested : 'oliva';
  document.documentElement.dataset.paleta = palette;
  document.querySelector('meta[name="theme-color"]').content = '#ffffff';
})();
