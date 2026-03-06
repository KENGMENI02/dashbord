import { Component, inject } from '@angular/core';
import { NgIf, NgFor, NgClass, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReservationsService } from '../../services/reservations.service';
import { ChambresService } from '../../services/chambres.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-reservations',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './reservations.component.html',
  // ⚠️ NotificationService est LOCAL → doit être déclaré ici
  providers: [NotificationService]
})
export class ReservationsComponent {

  // Injection des services
  reservationsService = inject(ReservationsService);
  chambresService = inject(ChambresService);
  notificationService = inject(NotificationService);

  // Afficher/cacher le formulaire
  formulaireVisible: boolean = false;

  // Message d'erreur
  erreur: string = '';

  // Objet nouvelle réservation
  nouvelleReservation = {
    chambreId: 0,
    client: '',
    dateArrivee: '',
    dateDepart: '',
    statut: 'en-attente' as 'confirmee' | 'en-attente' | 'annulee'
  };

  // Bascule le formulaire
  toggleFormulaire(): void {
    this.formulaireVisible = !this.formulaireVisible;
    this.erreur = '';
  }

  // Ajoute une réservation
  onAjouter(): void {

    // Vérification des champs obligatoires
    if (!this.nouvelleReservation.client ||
        !this.nouvelleReservation.chambreId ||
        !this.nouvelleReservation.dateArrivee ||
        !this.nouvelleReservation.dateDepart) {
      this.erreur = 'Tous les champs sont obligatoires';
      return;
    }

    // Ajoute la réservation via le service
    this.reservationsService.ajouterReservation({
      chambreId: Number(this.nouvelleReservation.chambreId),
      client: this.nouvelleReservation.client,
      dateArrivee: this.nouvelleReservation.dateArrivee,
      dateDepart: this.nouvelleReservation.dateDepart,
      statut: this.nouvelleReservation.statut
    });

    // Notification
    this.notificationService.ajouterNotification(
      `Réservation de ${this.nouvelleReservation.client} ajoutée`
    );

    // Réinitialise le formulaire
    this.nouvelleReservation = {
      chambreId: 0,
      client: '',
      dateArrivee: '',
      dateDepart: '',
      statut: 'en-attente'
    };
    this.formulaireVisible = false;
    this.erreur = '';
  }

  // Supprime une réservation
  onSupprimer(id: number): void {
    this.reservationsService.supprimerReservation(id);
    this.notificationService.ajouterNotification(
      `Réservation supprimée`
    );
  }

  // Retourne les classes CSS selon le statut
  getClassesStatut(statut: string): string {
    switch (statut) {
      case 'confirmee':  return 'bg-green-100 text-green-600';
      case 'en-attente': return 'bg-orange-100 text-orange-500';
      case 'annulee':    return 'bg-red-100 text-red-500';
      default:           return 'bg-gray-100 text-gray-500';
    }
  }
}
