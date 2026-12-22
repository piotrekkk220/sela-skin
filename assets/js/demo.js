document.addEventListener('click', (event) => {
  if (!event.target.closest('[data-demo]')) return;
  event.preventDefault();
  window.alert('Wersja demonstracyjna. Dane są fikcyjne, kontakt i rezerwacje są wyłączone.');
});
