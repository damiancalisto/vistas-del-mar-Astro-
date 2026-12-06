// Filtrado cruzado de paseos: categoría + dificultad + búsqueda libre.
(() => {
  const contenedor = document.querySelector('[data-paseos-filtros]');
  if (!contenedor) return;

  const tarjetas = [...document.querySelectorAll('[data-paseo-card]')];
  const botones = [...contenedor.querySelectorAll('[data-filtro-paseo]')];
  const buscador = contenedor.querySelector('[data-busqueda-paseos]');
  const contador = contenedor.querySelector('[data-paseos-contador]');
  const vacio = document.querySelector('[data-paseos-vacio]');

  const estado = {
    categoria: 'todos',
    dificultad: 'todas',
    busqueda: '',
  };

  const normalizar = (texto) =>
    (texto || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();

  const aplicar = () => {
    const busqueda = normalizar(estado.busqueda);
    let visibles = 0;

    tarjetas.forEach((tarjeta) => {
      const categorias = (tarjeta.dataset.categorias || '').split(' ');
      const dificultad = tarjeta.dataset.dificultad || '';
      const texto = normalizar(tarjeta.dataset.busqueda || tarjeta.textContent);

      const coincideCategoria =
        estado.categoria === 'todos' || categorias.includes(estado.categoria);
      const coincideDificultad =
        estado.dificultad === 'todas' || dificultad === estado.dificultad;
      const coincideBusqueda = !busqueda || texto.includes(busqueda);
      const mostrar = coincideCategoria && coincideDificultad && coincideBusqueda;

      tarjeta.classList.toggle('hidden', !mostrar);
      tarjeta.setAttribute('aria-hidden', String(!mostrar));

      if (mostrar) visibles += 1;
    });

    if (contador) {
      contador.textContent = `${visibles} ${visibles === 1 ? 'paseo' : 'paseos'}`;
    }

    if (vacio) {
      vacio.classList.toggle('hidden', visibles !== 0);
    }
  };

  botones.forEach((boton) => {
    boton.addEventListener('click', () => {
      const grupo = boton.dataset.filtroPaseo;
      const valor = boton.dataset.valor || '';

      estado[grupo] = valor;

      botones
        .filter((otro) => otro.dataset.filtroPaseo === grupo)
        .forEach((otro) => {
          const activo = otro === boton;
          otro.dataset.active = String(activo);
          otro.setAttribute('aria-pressed', String(activo));
        });

      aplicar();
    });
  });

  buscador?.addEventListener('input', () => {
    estado.busqueda = buscador.value;
    aplicar();
  });

  aplicar();
})();
