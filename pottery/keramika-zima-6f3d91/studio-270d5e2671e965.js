// The anchor measures pointer position. Its face contains both the fill and the label.
(() => {
  const header = document.getElementById('studio-header-bar');
  const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  for (const anchor of header.querySelectorAll('a[data-studio-magnet]')) {
    const face = anchor.querySelector('.studio-action-face');
    const reset = () => {
      face.style.removeProperty('--studio-magnet-x');
      face.style.removeProperty('--studio-magnet-y');
    };
    anchor.addEventListener('pointermove', event => {
      if (!motion.matches || event.pointerType === 'touch') return reset();
      const rect = anchor.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      face.style.setProperty('--studio-magnet-x', (x * 12).toFixed(2) + 'px');
      face.style.setProperty('--studio-magnet-y', (y * 8).toFixed(2) + 'px');
    }, { passive: true });
    anchor.addEventListener('pointerleave', reset);
    anchor.addEventListener('pointercancel', reset);
    anchor.addEventListener('blur', reset);
    motion.addEventListener('change', () => {
      if (!motion.matches) reset();
    });
  }
})();