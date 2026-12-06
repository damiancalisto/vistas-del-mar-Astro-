export interface CategoriaEquipamiento {
  icono: string;
  titulo: string;
  categoria: 'interior' | 'exterior';
  ancha?: boolean;
  listaDoble?: boolean;
  items: string[];
}

export const equipamiento: CategoriaEquipamiento[] = [
  {
    icono: 'tree-pine',
    titulo: 'Exterior y Seguridad',
    categoria: 'exterior',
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
    items: [
      'Conexión Wi-Fi de alta velocidad',
      'Smart TV o TV con señal satelital / streaming',
      'Enchufes accesibles cerca de camas y escritorios',
    ],
  },
];
