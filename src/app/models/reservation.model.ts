export interface Reservation {
  id: number;
  chambreId: number;
  client: string;
  dateArrivee: string;
  dateDepart: string;
  statut: 'confirmee' | 'en-attente' | 'annulee';
}