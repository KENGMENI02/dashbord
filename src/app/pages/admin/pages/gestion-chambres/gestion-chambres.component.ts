import { Component, inject } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChambresService } from '../../../../services/chambres.service';
import { NotificationService } from '../../../../services/notification.service';
import { Chambre } from '../../../../models/chambre.model';

@Component({
  selector: 'app-gestion-chambres',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule],
  templateUrl: './gestion-chambres.component.html',
  // ⚠️ NotificationService est LOCAL → doit être déclaré ici
  providers: [NotificationService]
})
export class GestionChambresComponent {

  // Injection des services
  chambresService = inject(ChambresService);
  notificationService = inject(NotificationService);

  // États du formulaire
  formulaireVisible: boolean = false;
  modeEdition: boolean = false;
  erreur: string = '';

  // Objet nouvelle chambre
  nouvelleChambre = {
    numero: '',
    type: 'simple' as 'simple' | 'double' | 'suite',
    prix: 0,
    disponible: true,
    description: '',
    etage: 1
  };

  // Chambre en cours d'édition
  chambreEnEdition: Chambre | null = null;

  // Bascule le formulaire et remet modeEdition à false
  toggleFormulaire(): void {
    this.formulaireVisible = !this.formulaireVisible;
    this.modeEdition = false;
    this.erreur = '';
    // Réinitialise le formulaire
    this.nouvelleChambre = {
      numero: '', type: 'simple', prix: 0,
      disponible: true, description: '', etage: 1
    };
  }

  // Active le mode édition et copie la chambre
  activerEdition(chambre: Chambre): void {
    this.chambreEnEdition = { ...chambre };
    this.modeEdition = true;
    this.formulaireVisible = true;
    this.erreur = '';
  }

  // Ajoute une nouvelle chambre
  onAjouter(): void {

    // Vérification des champs obligatoires
    if (!this.nouvelleChambre.numero || !this.nouvelleChambre.prix) {
      this.erreur = 'Le numéro et le prix sont obligatoires';
      return;
    }

    // Vérification que le numéro n'existe pas déjà
    const existe = this.chambresService.getChambres().some(
      c => c.numero === this.nouvelleChambre.numero
    );
    if (existe) {
      this.erreur = 'Ce numéro de chambre existe déjà';
      return;
    }

    // Ajoute la chambre via le service
    this.chambresService.ajouterChambre(this.nouvelleChambre);

    // Notification
    this.notificationService.ajouterNotification(
      `Chambre N° ${this.nouvelleChambre.numero} ajoutée`
    );

    // Réinitialise le formulaire
    this.toggleFormulaire();
  }

  // Modifie une chambre existante
  onModifier(): void {

    if (!this.chambreEnEdition) return;

    // Vérification des champs obligatoires
    if (!this.chambreEnEdition.prix) {
      this.erreur = 'Le prix est obligatoire';
      return;
    }

    // Modifie la chambre via le service
    this.chambresService.modifierChambre(this.chambreEnEdition);

    // Notification
    this.notificationService.ajouterNotification(
      `Chambre N° ${this.chambreEnEdition.numero} modifiée`
    );

    // Ferme le formulaire
    this.formulaireVisible = false;
    this.modeEdition = false;
    this.chambreEnEdition = null;
    this.erreur = '';
  }

  // Supprime une chambre
  onSupprimer(id: number): void {
    const chambre = this.chambresService.getChambreById(id);
    this.chambresService.supprimerChambre(id);
    this.notificationService.ajouterNotification(
      `Chambre N° ${chambre?.numero} supprimée`
    );
  }

  // Retourne les classes CSS pour le badge statut
  getClassesStatut(disponible: boolean): string {
    return disponible
      ? 'bg-green-100 text-green-600'
      : 'bg-red-100 text-red-500';
  }
}
