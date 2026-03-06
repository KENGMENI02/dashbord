import { Injectable, signal } from '@angular/core';
import { Reservation } from '../models/reservation.model';

@Injectable({
  providedIn: 'root'
})
export class ReservationsService {

  private readonly STORAGE_KEY = 'reservations';

  // Données par défaut si LocalStorage vide
  private readonly reservationsParDefaut: Reservation[] = [
    { id: 1, chambreId: 1, client: 'Alice Martin',  dateArrivee: '2026-03-01', dateDepart: '2026-03-05', statut: 'confirmee'  },
    { id: 2, chambreId: 2, client: 'Lucas Bernard', dateArrivee: '2026-03-10', dateDepart: '2026-03-12', statut: 'en-attente' },
    { id: 3, chambreId: 3, client: 'Emma Petit',    dateArrivee: '2026-03-15', dateDepart: '2026-03-20', statut: 'annulee'    },
    { id: 4, chambreId: 4, client: 'Noah Durand',   dateArrivee: '2026-03-22', dateDepart: '2026-03-25', statut: 'confirmee'  },
  ];

  // Signal chargé depuis LocalStorage au démarrage
  reservationsSignal = signal<Reservation[]>(this.chargerDepuisStorage());

  // Chargement depuis LocalStorage
  
  private chargerDepuisStorage(): Reservation[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : this.reservationsParDefaut;
  }

  // Sauvegarde dans LocalStorage
  private sauvegarderDansStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.reservationsSignal()));
  }

  // -------------------------------------------------------
  // Méthodes publiques
  // -------------------------------------------------------

  // Retourne toutes les réservations
  getReservations(): Reservation[] {
    return this.reservationsSignal();
  }

  // Retourne le nombre total de réservations
  getNombreReservations(): number {
    return this.reservationsSignal().length;
  }

  // Ajoute une réservation et sauvegarde dans LocalStorage
  ajouterReservation(reservation: Omit<Reservation, 'id'>): void {
    const newId = Date.now();
    const nouvelleReservation: Reservation = { id: newId, ...reservation };
    this.reservationsSignal.update(liste => [...liste, nouvelleReservation]);
    this.sauvegarderDansStorage();
  }

  // Supprime une réservation et sauvegarde dans LocalStorage
  supprimerReservation(id: number): void {
    this.reservationsSignal.update(liste => liste.filter(r => r.id !== id));
    this.sauvegarderDansStorage();
  }
}
