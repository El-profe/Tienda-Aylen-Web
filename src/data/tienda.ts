export const TIENDA_INFO = {
  nombre: 'Tienda Aylen',
  lema: 'Tu tienda de barrio, abierta hasta tarde para lo que necesites.',
  telefonoDisplay: '+591 76888191',
  whatsappNumero: '59176888191',
  direccion: 'Av/Principal Nuevo Amanecer, C/ 8 y 9 entrada',
  googleMapsUrl: 'https://maps.app.goo.gl/ugVTiM4moiXYV4Ka9?g_st=aw',
  horarioApertura: '8:00 a.m.',
  horarioCierre: '11:30 p.m.',
  horaPan: 'Desde las 4:00 p.m. en adelante',
} as const;

export function crearLinkWhatsApp(mensaje: string): string {
  const texto = encodeURIComponent(mensaje);
  return `https://wa.me/${TIENDA_INFO.whatsappNumero}?text=${texto}`;
}

export interface EstadoHorario {
  abierto: boolean;
  etiqueta: string;
  panDisponible: boolean;
}

export function obtenerEstadoActual(fecha = new Date()): EstadoHorario {
  const minutos = fecha.getHours() * 60 + fecha.getMinutes();
  const apertura = 8 * 60; // 08:00
  const cierre = 23 * 60 + 30; // 23:30
  const horaPan = 16 * 60; // 16:00

  const abierto = minutos >= apertura && minutos <= cierre;
  const panDisponible = abierto && minutos >= horaPan;

  return {
    abierto,
    etiqueta: abierto
      ? 'Abierto ahora · hasta 11:30 p.m.'
      : 'Cerrado · abrimos a las 8:00 a.m.',
    panDisponible,
  };
}

export interface CategoriaProducto {
  id: string;
  titulo: string;
  descripcion: string;
  destacado?: string;
  ejemplos: string[];
  consultaWhatsApp: string;
  acento: 'amber' | 'sky' | 'rose' | 'teal' | 'emerald';
}

export const CATEGORIAS_PRODUCTOS: CategoriaProducto[] = [
  {
    id: 'pan',
    titulo: 'Pan del día',
    descripcion:
      'Pan fresco para la tarde y la cena. Llega todos los días desde las 4:00 p.m. en adelante.',
    destacado: 'Desde las 4:00 p.m.',
    ejemplos: ['Pan casero', 'Pan de batalla', 'Para el té o cena'],
    consultaWhatsApp: 'Hola Tienda Aylen, quería consultar si ya llegó el pan de hoy.',
    acento: 'amber',
  },
  {
    id: 'sodas',
    titulo: 'Sodas y bebidas frías',
    descripcion:
      'Refrescos, sodas personales y familiares bien frías, agua y bebidas listas para llevar.',
    destacado: 'Bien frías',
    ejemplos: ['Sodas personales', 'Botellas familiares', 'Agua y jugos'],
    consultaWhatsApp: 'Hola Tienda Aylen, quería consultar qué sodas frías tienen disponibles.',
    acento: 'sky',
  },
  {
    id: 'snacks',
    titulo: 'Snacks y golosinas',
    descripcion:
      'Papas, galletas, dulces y antojos rápidos para compartir o picar a cualquier hora.',
    ejemplos: ['Papas y bocaditos', 'Galletas', 'Dulces y chocolates'],
    consultaWhatsApp: 'Hola Tienda Aylen, quería consultar por snacks y golosinas.',
    acento: 'rose',
  },
  {
    id: 'recargas',
    titulo: 'Recargas y tarjetas',
    descripcion:
      'Recargas telefónicas al instante y tarjetas para Entel, Tigo y Viva para que nunca te quedes sin saldo ni megas.',
    destacado: 'Entel · Tigo · Viva',
    ejemplos: ['Entel', 'Tigo', 'Viva'],
    consultaWhatsApp:
      'Hola Tienda Aylen, quiero hacer una recarga o consultar por tarjetas (Entel, Tigo o Viva).',
    acento: 'teal',
  },
  {
    id: 'cerveza-gas',
    titulo: 'Cerveza y gas',
    descripcion:
      'Cerveza fría en lata o botella lista para disfrutar y garrafas de gas domiciliario cuando las necesites.',
    destacado: 'Fría y al paso',
    ejemplos: ['Cerveza fría en lata', 'Cerveza en botella', 'Garrafas de gas'],
    consultaWhatsApp: 'Hola Tienda Aylen, quería consultar por cerveza fría o garrafa de gas.',
    acento: 'amber',
  },
  {
    id: 'abarrotes',
    titulo: 'Abarrotes y básicos',
    descripcion:
      'Lo indispensable para tu cocina y hogar sin tener que caminar lejos ni hacer filas.',
    ejemplos: ['Lácteos y huevos', 'Arroz, fideo y aceite', 'Artículos del hogar'],
    consultaWhatsApp: 'Hola Tienda Aylen, quería consultar si tienen un producto de abarrotes.',
    acento: 'emerald',
  },
];
