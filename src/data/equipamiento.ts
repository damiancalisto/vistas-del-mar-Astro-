export interface CategoriaEquipamiento {
  icono: string;
  titulo: string;
  categoria: 'interior' | 'exterior';
  imagen: string;
  imagenAlt: string;
  ancha?: boolean;
  listaDoble?: boolean;
  items: string[];
}

export const equipamiento: CategoriaEquipamiento[] = [
  {
    icono: 'tree-pine',
    titulo: 'Exterior y Seguridad',
    categoria: 'exterior',
    imagen: '/img/Front.jpg',
    imagenAlt: 'Frente de la cabaña con su jardín y acceso exterior',
    ancha: true,
    listaDoble: true,
    items: [
      'Estacionamiento privado dentro del recinto',
      'Parrilla / quincho para asados',
      'Terraza con vista y mobiliario exterior',
      'Iluminación perimetral exterior y luces de emergencia',
    ],
  },
  {
    icono: 'chef-hat',
    titulo: 'Cocina y Comedor',
    categoria: 'interior',
    imagen: '/img/Cocina 4 .jpg',
    imagenAlt: 'Cocina equipada con horno, refrigerador y vajilla',
    items: [
      'Cocina a gas / encimera y horno',
      'Refrigerador con congelador',
      'Microondas, hervidor eléctrico y tostadora',
      'Vajilla completa, cubiertos, ollas y sartenes',
      'Mesa y sillas de comedor',
    ],
  },
  {
    icono: 'droplets',
    titulo: 'Baño y Aseo',
    categoria: 'interior',
    imagen: '/img/Baño.avif',
    imagenAlt: 'Baño privado con ducha y agua caliente',
    items: [
      'Baño privado con ducha y agua caliente continua (califont)',
      'Toallas de mano y toallas de baño',
      'Secador de pelo',
      'Jabón de manos y papel higiénico inicial',
    ],
  },
  {
    icono: 'flame',
    titulo: 'Confort y Climatización',
    categoria: 'interior',
    imagen: '/img/Pieza grande .jpg',
    imagenAlt: 'Dormitorio con ropa de cama y calefacción',
    items: [
      'Calefacción (estufa a leña, combustión lenta tipo Bosca o calefactor eléctrico)',
      'Ropa de cama completa (sábanas, plumones térmicos y frazadas adicionales)',
      'Cortinas roller o blackout para privacidad y descanso',
    ],
  },
  {
    icono: 'wifi',
    titulo: 'Conectividad y Entretenimiento',
    categoria: 'interior',
    imagen: '/img/Living 4 .jpg',
    imagenAlt: 'Living con Smart TV y espacios de descanso',
    items: [
      'Conexión Wi-Fi de alta velocidad',
      'Smart TV o TV con señal satelital / streaming',
      'Enchufes accesibles cerca de camas y escritorios',
    ],
  },
];
