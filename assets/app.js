(function () {
  // Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Interactive Paint Swatch Visualizer
  const wallFill = document.getElementById('wallFill');
  const colorCode = document.getElementById('activeColorCode');
  const colorName = document.getElementById('activeColorName');
  const colorMeta = document.getElementById('activeColorMeta');
  const swatches = document.querySelectorAll('.swatch-btn');

  swatches.forEach((btn) => {
    btn.addEventListener('click', () => {
      swatches.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const hex = btn.dataset.hex || '#06B6D4';
      if (wallFill) wallFill.setAttribute('fill', hex);
      if (colorCode) {
        colorCode.textContent = btn.dataset.code || '';
        colorCode.style.borderLeft = `6px solid ${hex}`;
      }
      if (colorName) colorName.textContent = btn.dataset.name || '';
      if (colorMeta) colorMeta.textContent = btn.dataset.meta || '';
    });
  });

  if (colorCode) {
    colorCode.style.borderLeft = '6px solid #06B6D4';
  }

  // Paint Coverage & Can Estimator
  const wallAreaInput = document.getElementById('wallArea');
  const coatCountSelect = document.getElementById('coatCount');
  const litersOutput = document.getElementById('litersOutput');
  const cansOutput = document.getElementById('cansOutput');

  function updatePaintEstimate() {
    if (!wallAreaInput || !coatCountSelect || !litersOutput || !cansOutput) return;

    const area = Math.max(1, parseFloat(wallAreaInput.value) || 0);
    const coats = parseInt(coatCountSelect.value, 10) || 2;
    const coveragePerLiter = 12; // Standard ~12 m2 / liter / coat

    const totalLiters = (area * coats) / coveragePerLiter;
    litersOutput.textContent = `${totalLiters.toFixed(1)} Lít`;

    let remaining = Math.ceil(totalLiters);
    const cans18 = Math.floor(remaining / 18);
    remaining -= cans18 * 18;
    const cans5 = Math.floor(remaining / 5);
    remaining -= cans5 * 5;
    const cans1 = remaining;

    const parts = [];
    if (cans18 > 0) parts.push(`${cans18} thùng 18L`);
    if (cans5 > 0) parts.push(`${cans5} lon 5L`);
    if (cans1 > 0) parts.push(`${cans1} lon 1L`);

    cansOutput.textContent = parts.length > 0 ? parts.join(' + ') : '1 lon 1L';
  }

  if (wallAreaInput && coatCountSelect) {
    wallAreaInput.addEventListener('input', updatePaintEstimate);
    coatCountSelect.addEventListener('change', updatePaintEstimate);
    updatePaintEstimate();
  }

  // Tap-to-scroll full website preview on touch devices
  document.querySelectorAll('.scroll-preview').forEach((el) => {
    el.addEventListener('click', () => {
      el.classList.toggle('is-scrolling');
    });
  });
})();
