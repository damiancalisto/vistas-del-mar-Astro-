document.querySelectorAll('.carrusel').forEach((carrusel) => {
  const pista = carrusel.querySelector('.carrusel-pista');
  // El track se desplaza con transform, sin scroll nativo (no secuestra el scroll de la página).
  let track = pista.querySelector('.carrusel-track');
  if (!track) {
    track = document.createElement('div');
    track.className = 'carrusel-track flex transition-transform duration-500 ease-linear';
    while (pista.firstChild) track.appendChild(pista.firstChild);
    pista.appendChild(track);
  }
  const slides = track.querySelectorAll('.carrusel-slide');
  const btnPrev = carrusel.querySelector('.carrusel-prev');
  const btnNext = carrusel.querySelector('.carrusel-next');
  let indice = 0;
  let intervalo = null;

  const pintar = () => {
    track.style.transform = `translateX(-${indice * 100}%)`;
  };

  const irA = (i) => {
    indice = (i + slides.length) % slides.length;
    pintar();
  };

  const iniciar = () => {
    detener();
    intervalo = setInterval(() => irA(indice + 1), 4000);
  };

  const detener = () => {
    if (intervalo) {
      clearInterval(intervalo);
      intervalo = null;
    }
  };

  btnPrev.addEventListener('click', () => {
    irA(indice - 1);
    iniciar();
  });

  btnNext.addEventListener('click', () => {
    irA(indice + 1);
    iniciar();
  });

  // Deslizar con el dedo en pantallas táctiles (sin bloquear el scroll vertical).
  let inicioX = null;
  let inicioY = null;

  track.addEventListener(
    'touchstart',
    (e) => {
      inicioX = e.touches[0].clientX;
      inicioY = e.touches[0].clientY;
      detener();
    },
    { passive: true }
  );

  track.addEventListener(
    'touchend',
    (e) => {
      if (inicioX === null) return;
      const dx = e.changedTouches[0].clientX - inicioX;
      const dy = e.changedTouches[0].clientY - inicioY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        irA(dx < 0 ? indice + 1 : indice - 1);
      }
      inicioX = null;
      inicioY = null;
      iniciar();
    },
    { passive: true }
  );

  // Solo avanza mientras el carrusel está visible: cada imagen se ve sus 4 segundos completos.
  let enPantalla = true;
  if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          enPantalla = entrada.isIntersecting;
          if (enPantalla) {
            iniciar();
          } else {
            detener();
          }
        });
      },
      { threshold: 0.35 }
    );
    observador.observe(carrusel);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      detener();
    } else if (enPantalla) {
      iniciar();
    }
  });

  pintar();
  iniciar();
});

const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const imagen = lightbox.querySelector('.lightbox-img');

  const abrir = (img) => {
    imagen.src = img.currentSrc || img.src;
    imagen.alt = img.alt;
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
  };

  const cerrar = () => {
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    imagen.removeAttribute('src');
  };

  document.querySelectorAll('.carrusel-slide img').forEach((img) => {
    img.addEventListener('click', () => abrir(img));
  });

  lightbox.addEventListener('click', cerrar);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrar();
  });
}

const formReserva = document.getElementById('form-reserva');
if (formReserva) {
  const llegada = document.getElementById('llegada');
  const salida = document.getElementById('salida');
  const nombre = document.getElementById('nombre');
  const apellido = document.getElementById('apellido');
  const rut = document.getElementById('rut');
  const correo = document.getElementById('correo');
  const celular = document.getElementById('celular');
  const mensaje = document.getElementById('reserva-mensaje');
  const panelConfirmacion = document.getElementById('reserva-confirmacion');
  const btnCorreoConfirmacion = document.getElementById('btn-correo-confirmacion');
  const btnWhatsappConfirmacion = document.getElementById('btn-whatsapp-confirmacion');
  const hoy = new Date().toISOString().split('T')[0];

  // ---------- Calendario de disponibilidad ----------
  const calGrid = document.getElementById('cal-grid');
  const calMes = document.getElementById('cal-mes');
  const calPrev = document.getElementById('cal-prev');
  const calNext = document.getElementById('cal-next');
  const calResumen = document.getElementById('cal-resumen');
  const CLAVE_RESERVAS = 'reservas-rutas-del-mar';
  const NOMBRES_MES = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
  ];

  const DIA_BASE =
    'cal-dia grid aspect-square min-h-10 place-items-center rounded-[10px] border-0 p-0 font-nunito text-[0.9rem] transition-colors enabled:hover:bg-teal-50';
  const DIA_VACIO = 'invisible cursor-default';
  const DIA_PASADO = 'cursor-not-allowed text-slate-300';
  const DIA_OCUPADO = 'cursor-not-allowed bg-red-100 text-red-700 line-through';
  const DIA_RANGO = 'bg-teal-100 font-bold text-teal-700';
  const DIA_INICIO = 'bg-teal-700 font-bold text-white';

  const aISO = (fecha) => {
    const y = fecha.getFullYear();
    const m = String(fecha.getMonth() + 1).padStart(2, '0');
    const d = String(fecha.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const desdeISO = (iso) => new Date(`${iso}T00:00:00`);

  const formatoFecha = (iso) =>
    desdeISO(iso).toLocaleDateString('es-CL', { day: '2-digit', month: 'long', year: 'numeric' });

  const nochesEntre = (ini, fin) =>
    Math.round((desdeISO(fin) - desdeISO(ini)) / 86400000);

  const leerReservas = () => {
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE_RESERVAS) || '[]');
      return Array.isArray(datos) ? datos : [];
    } catch (e) {
      return [];
    }
  };

  const guardarReserva = (reserva) => {
    try {
      const reservas = leerReservas();
      reservas.push(reserva);
      localStorage.setItem(CLAVE_RESERVAS, JSON.stringify(reservas));
    } catch (e) {
      // Si el navegador bloquea el almacenamiento, la reserva igual se envía por WhatsApp.
    }
  };

  // Días (noches) ocupados: la fecha de salida queda libre para otra llegada.
  const calcularOcupados = () => {
    const ocupados = new Set();
    leerReservas().forEach((reserva) => {
      if (!reserva || !reserva.llegada || !reserva.salida) return;
      const cursor = desdeISO(reserva.llegada);
      const limite = desdeISO(reserva.salida);
      while (cursor < limite) {
        ocupados.add(aISO(cursor));
        cursor.setDate(cursor.getDate() + 1);
      }
    });
    return ocupados;
  };

  let ocupados = calcularOcupados();
  const hoyISO = aISO(new Date());
  const ahora = new Date();
  let llegadaSel = null;
  let salidaSel = null;
  const mesVisible = new Date(ahora.getFullYear(), ahora.getMonth(), 1);

  const rangoConOcupados = (ini, fin) => {
    const cursor = desdeISO(ini);
    const limite = desdeISO(fin);
    while (cursor < limite) {
      if (ocupados.has(aISO(cursor))) return true;
      cursor.setDate(cursor.getDate() + 1);
    }
    return false;
  };

  const actualizarResumen = () => {
    if (!calResumen) return;
    calResumen.dataset.error = 'false';
    if (llegadaSel && salidaSel) {
      llegada.value = llegadaSel;
      salida.value = salidaSel;
      const noches = nochesEntre(llegadaSel, salidaSel);
      calResumen.textContent = `${formatoFecha(llegadaSel)} → ${formatoFecha(salidaSel)} · ${noches} ${noches === 1 ? 'noche' : 'noches'}`;
    } else if (llegadaSel) {
      llegada.value = llegadaSel;
      salida.value = '';
      calResumen.textContent = `Llegada: ${formatoFecha(llegadaSel)}. Ahora elige la fecha de salida.`;
    } else {
      llegada.value = '';
      salida.value = '';
      calResumen.textContent = 'Selecciona tu fecha de llegada.';
    }
  };

  const pintarCalendario = () => {
    if (!calGrid) return;
    const anio = mesVisible.getFullYear();
    const mes = mesVisible.getMonth();
    calMes.textContent = `${NOMBRES_MES[mes]} ${anio}`;

    const desplazamiento = (new Date(anio, mes, 1).getDay() + 6) % 7;
    const diasEnMes = new Date(anio, mes + 1, 0).getDate();

    calGrid.innerHTML = '';

    for (let i = 0; i < desplazamiento; i++) {
      const hueco = document.createElement('button');
      hueco.type = 'button';
      hueco.className = `${DIA_BASE} ${DIA_VACIO}`;
      hueco.tabIndex = -1;
      hueco.setAttribute('aria-hidden', 'true');
      calGrid.appendChild(hueco);
    }

    for (let dia = 1; dia <= diasEnMes; dia++) {
      const iso = aISO(new Date(anio, mes, dia));
      const boton = document.createElement('button');
      boton.type = 'button';
      boton.className = `${DIA_BASE} text-slate-900`;
      boton.textContent = String(dia);
      boton.dataset.fecha = iso;

      if (iso < hoyISO) {
        boton.classList.add(...DIA_PASADO.split(' '));
        boton.classList.remove('text-slate-900');
        boton.disabled = true;
      }

      if (ocupados.has(iso)) {
        boton.classList.add(...DIA_OCUPADO.split(' '));
        boton.classList.remove('text-slate-900', 'text-slate-300');
        boton.disabled = true;
        boton.title = 'Fecha ocupada';
        boton.setAttribute('aria-label', `${dia} de ${NOMBRES_MES[mes]} - ocupado`);
      }

      if (llegadaSel && iso === llegadaSel) {
        boton.classList.add(...DIA_INICIO.split(' '));
        boton.classList.remove('text-slate-900', 'text-slate-300', 'text-red-700', 'text-teal-700');
      }
      if (salidaSel && iso === salidaSel) {
        boton.classList.add(...DIA_INICIO.split(' '));
        boton.classList.remove('text-slate-900', 'text-slate-300', 'text-red-700', 'text-teal-700');
      }
      if (llegadaSel && salidaSel && iso > llegadaSel && iso < salidaSel) {
        boton.classList.add(...DIA_RANGO.split(' '));
        boton.classList.remove('text-slate-900', 'text-slate-300', 'text-red-700');
      }

      boton.addEventListener('click', () => seleccionarDia(iso));
      calGrid.appendChild(boton);
    }

    calPrev.disabled = anio === ahora.getFullYear() && mes === ahora.getMonth();
  };

  const seleccionarDia = (iso) => {
    calResumen.dataset.error = 'false';

    if (!llegadaSel || salidaSel) {
      llegadaSel = iso;
      salidaSel = null;
    } else if (iso <= llegadaSel) {
      llegadaSel = iso;
      salidaSel = null;
    } else if (rangoConOcupados(llegadaSel, iso)) {
      calResumen.textContent = 'Hay días ocupados en ese rango. Elige otras fechas.';
      calResumen.dataset.error = 'true';
      return;
    } else {
      salidaSel = iso;
    }

    actualizarResumen();
    pintarCalendario();
    limpiarMensaje();
  };

  if (calPrev) {
    calPrev.addEventListener('click', () => {
      mesVisible.setMonth(mesVisible.getMonth() - 1);
      pintarCalendario();
    });
  }

  if (calNext) {
    calNext.addEventListener('click', () => {
      mesVisible.setMonth(mesVisible.getMonth() + 1);
      pintarCalendario();
    });
  }

  pintarCalendario();
  actualizarResumen();

  llegada.min = hoy;
  salida.min = hoy;

  const limpiarMensaje = () => {
    mensaje.textContent = '';
    mensaje.dataset.error = 'false';
    if (panelConfirmacion) {
      panelConfirmacion.classList.add('hidden');
      panelConfirmacion.classList.remove('flex');
    }
  };

  // Formatea el RUT mientras se escribe: 123456789 -> 12.345.678-9
  const formatearRut = (valor) => {
    const limpio = valor.replace(/[^0-9kK]/g, '').toUpperCase();
    if (limpio.length <= 1) return limpio;
    const cuerpo = limpio.slice(0, -1);
    const dv = limpio.slice(-1);
    const conPuntos = cuerpo.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `${conPuntos}-${dv}`;
  };

  // Valida el RUT chileno con módulo 11.
  const rutValido = (valor) => {
    const limpio = valor.replace(/[^0-9kK]/g, '').toUpperCase();
    if (limpio.length < 2) return false;
    const cuerpo = limpio.slice(0, -1);
    const dv = limpio.slice(-1);
    if (!/^\d+$/.test(cuerpo)) return false;
    let suma = 0;
    let multiplicador = 2;
    for (let i = cuerpo.length - 1; i >= 0; i--) {
      suma += Number(cuerpo[i]) * multiplicador;
      multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
    }
    const resto = 11 - (suma % 11);
    const dvEsperado = resto === 11 ? '0' : resto === 10 ? 'K' : String(resto);
    return dv === dvEsperado;
  };

  if (rut) {
    rut.addEventListener('input', () => {
      rut.value = formatearRut(rut.value);
      limpiarMensaje();
    });
  }

  llegada.addEventListener('change', () => {
    salida.min = llegada.value || hoy;
    if (salida.value && salida.value <= llegada.value) {
      salida.value = '';
    }
    limpiarMensaje();
  });

  salida.addEventListener('change', limpiarMensaje);
  [nombre, apellido, correo, celular].forEach((campo) => {
    if (campo) campo.addEventListener('input', limpiarMensaje);
  });

  const mostrarError = (texto) => {
    mensaje.textContent = texto;
    mensaje.dataset.error = 'true';
  };

  formReserva.addEventListener('submit', (e) => {
    e.preventDefault();
    limpiarMensaje();

    if (!llegada.value || !salida.value) {
      mostrarError('Por favor, selecciona la fecha de llegada y la de salida.');
      return;
    }

    if (salida.value <= llegada.value) {
      mostrarError('La fecha de salida debe ser posterior a la de llegada.');
      return;
    }

    if (!nombre.value.trim() || !apellido.value.trim()) {
      mostrarError('Por favor, ingresa tu nombre y apellido.');
      return;
    }

    if (!rut.value.trim() || !rutValido(rut.value)) {
      mostrarError('Por favor, ingresa un RUT válido (ej: 12.345.678-9).');
      return;
    }

    if (!correo.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.value.trim())) {
      mostrarError('Por favor, ingresa un correo electrónico válido.');
      return;
    }

    if (!celular.value.trim()) {
      mostrarError('Por favor, ingresa tu número de celular.');
      return;
    }

    const formato = (f) =>
      new Date(f + 'T00:00:00').toLocaleDateString('es-CL', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      });
    const noches = Math.round(
      (new Date(salida.value + 'T00:00:00') - new Date(llegada.value + 'T00:00:00')) / 86400000
    );

    const lineas = [
      'Solicitud de reserva - Cabaña Rutas del Mar',
      `Nombre: ${nombre.value.trim()} ${apellido.value.trim()}`,
      `RUT: ${rut.value.trim()}`,
      `Correo: ${correo.value.trim()}`,
      `Celular: ${celular.value.trim()}`,
      `Llegada: ${formato(llegada.value)} (Check-in 15:00)`,
      `Salida: ${formato(salida.value)} (Check-out 12:00)`,
      `Noches: ${noches}`,
    ];
    const texto = lineas.join('\n');

    const urlWhatsapp = `https://wa.me/56928251817?text=${encodeURIComponent(texto)}`;

    // Confirmación por correo (copia para el huésped).
    const asunto = 'Confirmación de solicitud de reserva - Cabaña Rutas del Mar';
    const cuerpoCorreo = [
      'Hola,',
      '',
      'Gracias por solicitar tu reserva en Cabaña Rutas del Mar. Este es el resumen de tu solicitud:',
      '',
      ...lineas.slice(1),
      '',
      'Un encargado se pondrá en contacto contigo para confirmar la disponibilidad.',
      '',
      'Cabaña Rutas del Mar - Sector Linao, Ancud, Región de Los Lagos',
    ].join('\n');
    const urlCorreo = `mailto:${correo.value.trim()}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpoCorreo)}`;

    if (btnWhatsappConfirmacion) btnWhatsappConfirmacion.href = urlWhatsapp;
    if (btnCorreoConfirmacion) btnCorreoConfirmacion.href = urlCorreo;

    window.open(urlWhatsapp, '_blank', 'noopener');

    // Guardar la reserva para bloquear esas fechas en la agenda.
    guardarReserva({
      llegada: llegada.value,
      salida: salida.value,
      nombre: `${nombre.value.trim()} ${apellido.value.trim()}`,
      rut: rut.value.trim(),
      correo: correo.value.trim(),
      celular: celular.value.trim(),
      creada: new Date().toISOString(),
    });
    ocupados = calcularOcupados();

    if (panelConfirmacion) {
      panelConfirmacion.classList.remove('hidden');
      panelConfirmacion.classList.add('flex');
    }
    mensaje.textContent = 'Solicitud generada. Enviamos el detalle por WhatsApp y puedes recibir la confirmación en tu correo.';
    mensaje.dataset.error = 'false';

    formReserva.reset();
    llegadaSel = null;
    salidaSel = null;
    actualizarResumen();
    pintarCalendario();
  });
}
