import { Injectable, signal } from '@angular/core';

// Interface pour un utilisateur
export interface Utilisateur {
  nom: string;
  email: string;
  motDePasse: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly STORAGE_KEY = 'utilisateurs';

  // Signal chargé depuis LocalStorage
  utilisateurs = signal<Utilisateur[]>(this.chargerDepuisStorage());

  // Signal de connexion
  estConnecte = signal<boolean>(false);

  // Nom de l'utilisateur connecté
  nomUtilisateur: string = '';

  // Chargement depuis LocalStorage
  
  private chargerDepuisStorage(): Utilisateur[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  // Sauvegarde dans LocalStorage
  private sauvegarderDansStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.utilisateurs()));
  }

  // Méthodes publiques

  // Vérifie si l'email est déjà utilisé
  emailExiste(email: string): boolean {
    return this.utilisateurs().some(u => u.email === email);
  }

  // Inscrit un nouvel utilisateur et sauvegarde dans LocalStorage
  inscrire(nom: string, email: string, motDePasse: string): void {
    const nouvelUtilisateur: Utilisateur = { nom, email, motDePasse };
    this.utilisateurs.update(liste => [...liste, nouvelUtilisateur]);
    this.sauvegarderDansStorage();
  }

  // Connecte l'utilisateur
  connecter(nom: string): void {
    this.nomUtilisateur = nom;
    this.estConnecte.set(true);
  }

  // Déconnecte l'utilisateur
  deconnecter(): void {
    this.nomUtilisateur = '';
    this.estConnecte.set(false);
  }

  // Retourne l'état de connexion
  isLoggedIn(): boolean {
    return this.estConnecte();
  }
}