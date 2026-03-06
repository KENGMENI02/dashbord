import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink, NgIf],
  templateUrl: './register.component.html',
})
export class RegisterComponent {

  // Injection des services
  private authService = inject(AuthService);
  private router = inject(Router);

  // Variables liées aux champs du formulaire
  nom: string = '';
  email: string = '';
  motDePasse: string = '';
  erreur: string = '';

  // Afficher/cacher le mot de passe
  afficherMotDePasse: boolean = false;

  onInscrire(): void {

    // 1. Vérification que tous les champs sont remplis
    if (!this.nom || !this.email || !this.motDePasse) {
      this.erreur = 'Tous les champs sont obligatoires';
      return;
    }

    // 2. Vérification que l'email n'est pas déjà utilisé
    if (this.authService.emailExiste(this.email)) {
      this.erreur = 'Cet email est déjà utilisé';
      return;
    }

    // 3. Inscription de l'utilisateur
    this.authService.inscrire(this.nom, this.email, this.motDePasse);

    // 4. Redirection vers la page de connexion
    this.router.navigate(['/login']);
  }
}