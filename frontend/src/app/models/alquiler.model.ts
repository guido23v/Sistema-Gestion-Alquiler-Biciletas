import { Cliente } from './cliente.model';
import { Bicicleta } from './bicicleta.model';

export interface Alquiler {
  alquiler_id?: number;
  cliente_id: number;
  bicicleta_id: number;
  fecha_inicio?: string;
  fecha_fin?: string | null;
  Cliente?: Cliente;
  Bicicleta?: Bicicleta;
}
