// Menú responsive: abre/cierra el panel móvil y anima el botón hamburguesa.
(function () {
  const menu = document.querySelector('.menu-top');
  if (!menu) return;

  const nav = menu.querySelector('.menu-nav');
  const boton = menu.querySelector('.menu-toggle');
  if (!nav || !boton) return;

  const lineas = boton.querySelectorAll('span');

  const cerrar = () => {
    nav.style.display = '';
    boton.setAttribute('aria-expanded', 'false');
    boton.setAttribute('aria-label', 'Abrir menú de navegación');
    lineas[0]?.classList.remove('translate-y-[6px]', 'rotate-45');
    lineas[1]?.classList.remove('opacity-0');
    lineas[2]?.classList.remove('-translate-y-[6px]', '-rotate-45');
  };

  boton.addEventListener('click', () => {
    const abierto = boton.getAttribute('aria-expanded') !== 'true';
    nav.style.display = abierto ? 'flex' : '';
    boton.setAttribute('aria-expanded', String(abierto));
    boton.setAttribute('aria-label', abierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');

    if (abierto) {
      lineas[0]?.classList.add('translate-y-[6px]', 'rotate-45');
      lineas[1]?.classList.add('opacity-0');
      lineas[2]?.classList.add('-translate-y-[6px]', '-rotate-45');
    } else {
      lineas[0]?.classList.remove('translate-y-[6px]', 'rotate-45');
      lineas[1]?.classList.remove('opacity-0');
      lineas[2]?.classList.remove('-translate-y-[6px]', '-rotate-45');
    }
  });

  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) cerrar();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrar();
  });

  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) cerrar();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) cerrar();
  });
})();
