import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChambresService } from '../../services/chambres.service';
import { NotificationService } from '../../services/notification.service';
import { CarteChambreComponent } from '../../components/carte-chambre/carte-chambre.component';

@Component({
  selector: 'app-chambres',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule, CarteChambreComponent],
  templateUrl: './chambres.component.html',
  // ⚠️ NotificationService est LOCAL → doit être déclaré ici
  providers: [NotificationService]
})
export class ChambresComponent {

  // Injection des services
  chambresService = inject(ChambresService);
  notificationService = inject(NotificationService);
  private router = inject(Router);

  // Filtre par type de chambre
  filtreType: string = 'tous';

  // Retourne les chambres filtrées selon filtreType
  getChambresFiltrees() {
    if (this.filtreType === 'tous') {
      return this.chambresService.getChambres();
    }
    return this.chambresService.getChambres().filter(
      c => c.type === this.filtreType
    );
  }

  

  // Toggle disponibilité + notification
  onToggle(id: number): void {
    this.chambresService.toggleDisponible(id);
    const chambre = this.chambresService.getChambreById(id);
    const statut = chambre?.disponible ? 'disponible' : 'occupée';
    this.notificationService.ajouterNotification(
      `Chambre ${chambre?.numero} marquée comme ${statut}`
    );
  }

  // Navigation vers le détail d'une chambre
  voirDetail(id: number): void {
    this.router.navigate(['/chambres', id]);
  }
}