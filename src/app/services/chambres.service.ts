import { Injectable, signal, computed } from '@angular/core';
import { Chambre } from '../models/chambre.model';

@Injectable({
  providedIn: 'root'
})
export class ChambresService {

  // Données par défaut si LocalStorage vide
  private readonly STORAGE_KEY = 'chambres';

  private readonly chambresParDefaut: Chambre[] = [
    { id: 1, numero: '101', type: 'simple', prix: 80,  disponible: true,  description: 'Chambre simple vue jardin',      etage: 1 },
    { id: 2, numero: '102', type: 'double', prix: 120, disponible: true,  description: 'Chambre double avec balcon',      etage: 1 },
    { id: 3, numero: '201', type: 'suite',  prix: 250, disponible: false, description: 'Suite luxe vue panoramique',      etage: 2 },
    { id: 4, numero: '202', type: 'simple', prix: 80,  disponible: false, description: 'Chambre simple calme',            etage: 2 },
    { id: 5, numero: '301', type: 'double', prix: 130, disponible: true,  description: 'Chambre double vue piscine',      etage: 3 },
    { id: 6, numero: '302', type: 'suite',  prix: 280, disponible: true,  description: 'Suite présidentielle',            etage: 3 },
  ];

  // Signal chargé depuis LocalStorage au démarrage
  chambresSignal = signal<Chambre[]>(this.chargerDepuisStorage());

  // -------------------------------------------------------
  // Chargement depuis LocalStorage
  // -------------------------------------------------------
  private chargerDepuisStorage(): Chambre[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : this.chambresParDefaut;
  }


  // Sauvegarde dans LocalStorage
  private sauvegarderDansStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.chambresSignal()));
  }

  // -------------------------------------------------------
  // Méthodes publiques
  // -------------------------------------------------------

  // Retourne toutes les chambres
  getChambres(): Chambre[] {
    return this.chambresSignal();
  }

  // Retourne une chambre par son id
  getChambreById(id: number): Chambre | undefined {
    return this.chambresSignal().find(c => c.id === id);
  }

  // Ajoute une chambre et sauvegarde dans LocalStorage
  ajouterChambre(chambre: Omit<Chambre, 'id'>): void {
    const newId = Date.now();
    const nouvelleChambre: Chambre = { id: newId, ...chambre };
    this.chambresSignal.update(liste => [...liste, nouvelleChambre]);
    this.sauvegarderDansStorage();
  }

  // Modifie une chambre et sauvegarde dans LocalStorage
  modifierChambre(chambre: Chambre): void {
    this.chambresSignal.update(liste =>
      liste.map(c => c.id === chambre.id ? chambre : c)
    );
    this.sauvegarderDansStorage();
  }

  // Supprime une chambre et sauvegarde dans LocalStorage
  supprimerChambre(id: number): void {
    this.chambresSignal.update(liste => liste.filter(c => c.id !== id));
    this.sauvegarderDansStorage();
  }

  // Change la disponibilité d'une chambre et sauvegarde
  toggleDisponible(id: number): void {
    this.chambresSignal.update(liste =>
      liste.map(c => c.id === id ? { ...c, disponible: !c.disponible } : c)
    );
    this.sauvegarderDansStorage();
  }

  // Retourne le nombre de chambres disponibles
  getNombreDisponibles(): number {
    return this.chambresSignal().filter(c => c.disponible).length;
  }
}
