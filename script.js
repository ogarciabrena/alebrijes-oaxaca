// Interacción del elemento firma: patrones auténticos
(function () {
  const items = document.querySelectorAll('.pattern-item');
  const shape = document.getElementById('pattern-shape');

  const fills = {
    rayado: 'url(#p-rayado)',
    punteado: 'url(#p-punteado)',
    greca: 'url(#p-greca)',
    escamas: 'url(#p-escamas)'
  };

  const baseColors = {
    rayado: 'var(--turquesa)',
    punteado: 'var(--fucsia)',
    greca: 'var(--azafran)',
    escamas: 'var(--cobalto)'
  };

  function activate(item) {
    items.forEach((i) => {
      i.classList.remove('active');
      i.setAttribute('aria-selected', 'false');
    });
    item.classList.add('active');
    item.setAttribute('aria-selected', 'true');

    const key = item.dataset.pattern;
    if (shape && fills[key]) {
      shape.setAttribute('fill', baseColors[key]);
      // brief transition: swap the overlay pattern by toggling opacity
      shape.style.transition = 'opacity 0.15s ease';
      shape.style.opacity = '0';
      setTimeout(() => {
        shape.setAttribute('fill', fills[key]);
        shape.style.opacity = '1';
      }, 150);
    }
  }

  items.forEach((item) => {
    item.addEventListener('click', () => activate(item));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate(item);
      }
    });
  });
})();
