// Filtro por categoría para las páginas de Servicio y Equipamiento.
document.querySelectorAll('[data-filtros]').forEach((grupo) => {
  const botones = grupo.querySelectorAll('[data-filtro]');
  const tarjetas = document.querySelectorAll('[data-category]');
  if (!botones.length || !tarjetas.length) return;

  botones.forEach((boton) => {
    boton.addEventListener('click', () => {
      const filtro = boton.dataset.filtro;

      botones.forEach((b) => {
        const activo = b === boton;
        b.dataset.active = String(activo);
        b.setAttribute('aria-pressed', String(activo));
      });

      tarjetas.forEach((tarjeta) => {
        const mostrar = filtro === 'todos' || tarjeta.dataset.category === filtro;
        tarjeta.classList.toggle('hidden', !mostrar);
      });
    });
  });
});
