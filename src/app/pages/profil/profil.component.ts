import { Component, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [NgIf, FormsModule],
  templateUrl: './profil.component.html',
})
export class ProfilComponent {

  // Injection du service
  authService = inject(AuthService);

  // Mode édition actif ou non
  modeEdition: boolean = false;

  // Nouveau nom saisi dans le formulaire
  nouveauNom: string = '';

  // Message de confirmation
  message: string = '';

  // Active le mode édition et copie le nom actuel
  activerEdition(): void {
    this.nouveauNom = this.authService.nomUtilisateur;
    this.modeEdition = true;
  }

  // Sauvegarde le nouveau nom
  sauvegarder(): void {

    // Vérification que le nom n'est pas vide
    if (!this.nouveauNom.trim()) {
      return;
    }

    // Met à jour le nom dans le service
    this.authService.nomUtilisateur = this.nouveauNom;

    // Ferme le mode édition
    this.modeEdition = false;

    // Affiche le message de confirmation pendant 3 secondes
    this.message = 'Profil mis à jour avec succès !';
    setTimeout(() => {
      this.message = '';
    }, 3000);
  }

  // Annule le mode édition
  annuler(): void {
    this.modeEdition = false;
    this.nouveauNom = '';
  }
}
