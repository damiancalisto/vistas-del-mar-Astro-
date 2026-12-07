const btnAgregar = document.getElementById('btn-agregar-opinion');
const modal = document.getElementById('modal-opinion');
const btnCerrar = document.getElementById('modal-cerrar');
const form = document.getElementById('form-opinion');
const nombreInput = document.getElementById('opinion-nombre');
const calificacionInput = document.getElementById('opinion-calificacion');
const comentarioInput = document.getElementById('opinion-comentario');
const estrellasBtns = document.querySelectorAll('.estrella-btn');
const mensaje = document.getElementById('form-opinion-mensaje');
const grid = document.getElementById('opiniones-grid');
const promedioNumero = document.getElementById('resena-promedio-numero');
const estrellasGrande = document.getElementById('resena-estrellas-grande');
const totalOpiniones = document.getElementById('resena-total');

const CLASE_OPINION =
  'opinion-card flex flex-col gap-3 rounded-2xl border border-transparent bg-white px-6 py-6 text-left shadow-[0_10px_30px_rgba(15,23,42,0.1)] transition hover:-translate-y-1.5 hover:border-teal-700/45 hover:shadow-[0_18px_40px_rgba(15,118,110,0.18)] sm:px-8 sm:py-7';
const CLASE_ESTRELLAS = 'opinion-estrellas text-[1.1rem] tracking-[0.2em] text-amber-500';
const CLASE_TEXTO = 'opinion-texto font-nunito text-base leading-[1.7] text-slate-700';
const CLASE_AUTOR = 'opinion-autor mt-auto font-nunito text-[0.98rem] font-bold text-slate-900';

const opinionesBase = [
  { estrellas: 5, texto: '"Un lugar muy cómodo y acogedor. Nos sentimos como en casa desde el primer momento."', autor: 'María González' },
  { estrellas: 5, texto: '"Tranquilo, limpio y con una vista increíble. Ideal para desconectar del ruido de la ciudad."', autor: 'José Muñoz' },
  { estrellas: 5, texto: '"La cabaña está muy bien equipada, la terraza y las hamacas son lo mejor para relajarse."', autor: 'Camila Rojas' },
  { estrellas: 5, texto: '"Muy cerca de la playa de Linao. Pude caminar al atardecer todos los días. Imperdible."', autor: 'Andrés Soto' },
  { estrellas: 5, texto: '"Excelente atención de parte de los dueños. Siempre dispuestos a ayudar con tips para pasear."', autor: 'Valentina Herrera' },
  { estrellas: 5, texto: '"Ambiente libre, silencioso y rodeado de naturaleza. Perfecto para una escapada con amigos."', autor: 'Felipe Contreras' },
  { estrellas: 5, texto: '"Todo impecable: ropa de cama, cocina, calefacción y estacionamiento. Muy completo."', autor: 'Daniela Fuentes' },
  { estrellas: 5, texto: '"El atardecer desde la cabaña es mágico. Sin duda volveremos el próximo verano."', autor: 'Matías Vera' },
  { estrellas: 4, texto: '"Muy cómodo, tranquilo y con todo lo necesario para desconectar. Lo recomendamos al 100%."', autor: 'Javiera Olivares' },
  { estrellas: 5, texto: '"Una experiencia única en Chiloé. La cabaña es cálida, limpia y con mucho encanto."', autor: 'Cristóbal Araya' }
];

const obtenerOpiniones = () => {
  try {
    const guardadas = localStorage.getItem('opiniones-rutas-del-mar');
    if (guardadas) {
      const extra = JSON.parse(guardadas);
      return [...opinionesBase, ...extra];
    }
  } catch (e) {
    // ignore
  }
  return [...opinionesBase];
};

const guardarOpinion = (opinion) => {
  try {
    const guardadas = localStorage.getItem('opiniones-rutas-del-mar');
    const extra = guardadas ? JSON.parse(guardadas) : [];
    extra.unshift(opinion);
    localStorage.setItem('opiniones-rutas-del-mar', JSON.stringify(extra));
  } catch (e) {
    // ignore
  }
};

const estrellasTexto = (n) => {
  const lleno = '★'.repeat(n);
  const vacio = '☆'.repeat(5 - n);
  return lleno + vacio;
};

const actualizarResumen = (opiniones) => {
  if (!promedioNumero || !estrellasGrande || !totalOpiniones) return;
  const total = opiniones.length;
  const suma = opiniones.reduce((acc, op) => acc + op.estrellas, 0);
  const promedio = total === 0 ? 0 : suma / total;
  promedioNumero.textContent = promedio.toFixed(1);
  const entero = Math.round(promedio);
  estrellasGrande.textContent = estrellasTexto(entero);
  totalOpiniones.textContent = `Basado en ${total} opinión${total === 1 ? '' : 'es'}`;
};

const renderizar = () => {
  const opiniones = obtenerOpiniones();
  actualizarResumen(opiniones);
  if (!grid) return;
  grid.innerHTML = '';
  opiniones.forEach((op) => {
    const article = document.createElement('article');
    article.className = CLASE_OPINION;
    const divEstrellas = document.createElement('div');
    divEstrellas.className = CLASE_ESTRELLAS;
    divEstrellas.textContent = estrellasTexto(op.estrellas);
    const pTexto = document.createElement('p');
    pTexto.className = CLASE_TEXTO;
    pTexto.textContent = `"${op.texto.replace(/^"|"$/g, '')}"`;
    const pAutor = document.createElement('p');
    pAutor.className = CLASE_AUTOR;
    pAutor.textContent = `— ${op.autor}`;
    article.appendChild(divEstrellas);
    article.appendChild(pTexto);
    article.appendChild(pAutor);
    grid.appendChild(article);
  });
};

const abrirModal = () => {
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  if (mensaje) {
    mensaje.textContent = '';
    mensaje.dataset.error = 'false';
  }
};

const cerrarModal = () => {
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
};

const marcarEstrellas = (valor) => {
  estrellasBtns.forEach((b, i) => {
    if (i < valor) {
      b.classList.add('text-amber-500');
      b.classList.remove('text-slate-300');
    } else {
      b.classList.add('text-slate-300');
      b.classList.remove('text-amber-500');
    }
  });
};

const mostrarError = (texto) => {
  if (!mensaje) return;
  mensaje.textContent = texto;
  mensaje.dataset.error = 'true';
};

if (btnAgregar) {
  btnAgregar.addEventListener('click', abrirModal);
}

if (btnCerrar) {
  btnCerrar.addEventListener('click', cerrarModal);
}

modal?.addEventListener('click', (e) => {
  if (e.target === modal) cerrarModal();
});

estrellasBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const valor = Number(btn.dataset.valor);
    calificacionInput.value = String(valor);
    marcarEstrellas(valor);
    if (mensaje) {
      mensaje.textContent = '';
      mensaje.dataset.error = 'false';
    }
  });
});

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (mensaje) {
    mensaje.textContent = '';
    mensaje.dataset.error = 'false';
  }

  const nombre = nombreInput.value.trim();
  const calificacion = Number(calificacionInput.value);
  const comentario = comentarioInput.value.trim();

  if (!nombre) {
    mostrarError('Por favor, ingresa tu nombre.');
    return;
  }
  if (!calificacion) {
    mostrarError('Por favor, selecciona una calificación.');
    return;
  }
  if (!comentario) {
    mostrarError('Por favor, escribe tu comentario.');
    return;
  }

  guardarOpinion({
    estrellas: calificacion,
    texto: `"${comentario}"`,
    autor: nombre
  });

  form.reset();
  calificacionInput.value = '0';
  marcarEstrellas(0);
  cerrarModal();
  renderizar();
});

renderizar();
