import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { Chambre } from '../../models/chambre.model';

@Component({
  selector: 'app-carte-chambre',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carte-chambre.component.html',
})
export class CarteChambreComponent {

  // Reçoit la chambre depuis le composant parent
  @Input() chambre!: Chambre;

  // Émet l'id de la chambre vers le parent pour toggle
  @Output() toggle = new EventEmitter<number>();

  // Émet l'id de la chambre vers le parent pour voir le détail
  @Output() voirDetail = new EventEmitter<number>();

  // Émet l'id via toggle
  onToggle(): void {
    this.toggle.emit(this.chambre.id);
  }

  // Émet l'id via voirDetail
  onVoirDetail(): void {
    this.voirDetail.emit(this.chambre.id);
  }

  // Retourne les classes CSS selon disponibilité
  getClassesCarte(): string {
    return this.chambre.disponible
      ? 'border-green-300 bg-green-50'
      : 'border-red-300 bg-red-50';
  }
}