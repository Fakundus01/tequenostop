import type { Branch } from '../types/catalog'

export const branches: Branch[] = [
  {
    id: 'villa-lynch',
    zone: 'Villa Lynch',
    address: 'Calle 89 1540, San Martín, Buenos Aires',
    hours: 'Lunes a sábado · 11:30 a 22:30',
    coverage: 'Envío gratis en la zona y retiro en mostrador',
    note: 'Punto principal para take away, combos familiares y pedidos por WhatsApp.',
  },
  {
    id: 'microcentro',
    zone: 'Microcentro',
    address: 'Placeholder comercial para futura sucursal o dark kitchen',
    hours: 'Todos los días · 12:00 a 23:00',
    coverage: 'Cobertura estimada: Centro, Congreso y San Nicolás',
    note: 'Bloque preparado para expansión, alianzas con apps y logística urbana.',
  },
  {
    id: 'norte',
    zone: 'Zona Norte',
    address: 'Placeholder para punto de entrega o cocina asociada',
    hours: 'Viernes a domingo · 18:00 a 00:00',
    coverage: 'Cobertura estimada: Vicente López, Olivos y Florida',
    note: 'Ideal para comunicar crecimiento y alcance sin recargar la propuesta inicial.',
  },
]
