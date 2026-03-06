export interface Chambre {
  id: number;
  numero: string;
  type: 'simple' | 'double' | 'suite';
  prix: number;
  disponible: boolean;
  description: string;
  etage: number;
}