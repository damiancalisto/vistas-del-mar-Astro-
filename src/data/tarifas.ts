export interface Tarifa {
  Temporada: string;
  meses: string;
  precio: string;
  detalle: string;
  destacada?: boolean;
  incluye: string[];
}

export const tarifas: Tarifa[] = [
  {
    Temporada: 'TEMPORADA ALTA',
    meses: 'Octubre – Marzo',
    precio: '$59.990',
    detalle: 'por noche · hasta 4 personas',
    destacada: true,
    incluye: [
      'Estacionamiento y Wi-Fi incluidos',
      'Estufa a Pellets',
      'Mínimo 1 noche de estadía',
    ],
  },
  {
    Temporada: 'TEMPORADA BAJA',
    meses: 'Abril – Septiembre',
    precio: '$44.990',
    detalle: 'por noche · hasta 4 personas',
    incluye: [
      'Estacionamiento y Wi-Fi incluidos',
      'Estufa a Pellest',
      'Mínimo 1 noche de estadía',
    ],
  },
];
