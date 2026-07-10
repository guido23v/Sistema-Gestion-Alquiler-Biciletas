export interface Bicicleta {
  bicicleta_id?: number;
  codigo: string;
  tipo: 'urbana' | 'montaña' | 'electrica' | 'ruta';
  estado: 'disponible' | 'alquilada' | 'mantenimiento' | 'fuera_de_servicio';
  ubicacion_actual?: string;
}
