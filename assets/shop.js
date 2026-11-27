// Small shop behaviour: cart counter (localStorage), gallery thumbnails, variant switch (updates the shown EAN
// and the URL without reloading - like many shops do, which the seal has to follow).
(() => {
  const countEl = document.querySelector('[data-cart-count]');
  const read = () => Number(localStorage.getItem('cart') || 0);
  if (countEl) countEl.textContent = read();
  document.querySelectorAll('[data-add-to-cart]').forEach(btn => btn.addEventListener('click', () => {
    const qty = Number(btn.parentElement.querySelector('input')?.value || 1);
    localStorage.setItem('cart', read() + qty);
    if (countEl) countEl.textContent = read();
    btn.textContent = '✓ Hinzugefügt';
    setTimeout(() => (btn.textContent = 'In den Warenkorb'), 1500);
  }));
  const main = document.querySelector('.gallery .main');
  document.querySelectorAll('[data-thumb]').forEach(t => t.addEventListener('click', () => main && (main.src = t.src)));
  const variant = document.querySelector('[data-variant]');
  if (variant) {
    variant.addEventListener('change', () => {
      const gtin = document.querySelector('[data-gtin]');
      if (gtin) gtin.textContent = variant.value;
      const u = new URL(location.href);
      u.searchParams.set('variant', variant.value);
      history.replaceState({}, '', u);
    });
  }
})();
