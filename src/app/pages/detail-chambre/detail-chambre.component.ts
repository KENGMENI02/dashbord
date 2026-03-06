import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, NgIf, TitleCasePipe } from '@angular/common';
import { ChambresService } from '../../services/chambres.service';
import { Chambre } from '../../models/chambre.model';

@Component({
  selector: 'app-detail-chambre',
  standalone: true,
  imports: [CommonModule,TitleCasePipe],
  templateUrl: './detail-chambre.component.html',
})
export class DetailChambreComponent {

  private route = inject(ActivatedRoute);
  private chambresService = inject(ChambresService);
  private router = inject(Router);

  // Chambre récupérée depuis le service
  chambre: Chambre | undefined;

  constructor() {
    // Lit le paramètre :id depuis l'URL → /chambres/1 → id = 1
    const id = Number(this.route.snapshot.params['id']);
    // Récupère la chambre correspondante
    this.chambre = this.chambresService.getChambreById(id);
  }

  // Retourne à la liste des chambres
  retourListe(): void {
    this.router.navigate(['/chambres']);
  }
}
