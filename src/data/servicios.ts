export interface Servicio {
  icono: string;
  titulo: string;
  descripcion: string;
  categoria: 'interior' | 'exterior' | 'servicios';
  ancho?: boolean;
}

export const servicios: Servicio[] = [
  {
    icono: '📶',
    titulo: 'Conectividad',
    descripcion: 'Wi-Fi de alta velocidad satelital',
    categoria: 'interior',
  },
  {
    icono: '🔥',
    titulo: 'Calefacción',
    descripcion: 'Estufa a pellets eficiente y segura',
    categoria: 'interior',
  },
  {
    icono: '🚗',
    titulo: 'Estacionamiento',
    descripcion: 'Espacio privado y seguro dentro del recinto',
    categoria: 'exterior',
  },
  {
    icono: '🛏️',
    titulo: 'Ropa de cama',
    descripcion: 'Plumones térmicos, sábanas y toallas incluidas',
    categoria: 'interior',
  },
  {
    icono: '🚿',
    titulo: 'Agua caliente',
    descripcion: 'Sistema continuo por calefón',
    categoria: 'interior',
  },
  {
    icono: '🌿',
    titulo: 'Terraza y exterior',
    descripcion: 'Terraza privada con bancas y hamacas',
    categoria: 'exterior',
  },
  {
    icono: '🤝',
    titulo: 'Atención y check-in',
    descripcion: 'Check-in presencial y asistencia durante toda la estancia',
    categoria: 'servicios',
    ancho: true,
  },
];
