import { Component, inject, computed } from '@angular/core';
import { ChambresService } from '../../services/chambres.service';
import { ReservationsService } from '../../services/reservations.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {

  // Injection des services
  chambresService = inject(ChambresService);
  reservationsService = inject(ReservationsService);
  authService = inject(AuthService);

  // Computed signals — se recalculent automatiquement quand les données changent

  // Nombre total de chambres
  totalChambres = computed(() => this.chambresService.chambresSignal().length);

  // Nombre de chambres disponibles
  chambresDisponibles = computed(() => this.chambresService.getNombreDisponibles());

  // Nombre de chambres occupées
  chambresOccupees = computed(() =>
    this.totalChambres() - this.chambresDisponibles()
  );

  // Nombre total de réservations
  totalReservations = computed(() => this.reservationsService.getNombreReservations());

  // Taux d'occupation en pourcentage
  tauxOccupation = computed(() => {
    if (this.totalChambres() === 0) return 0;
    return Math.round((this.chambresOccupees() / this.totalChambres()) * 100);
  });
}