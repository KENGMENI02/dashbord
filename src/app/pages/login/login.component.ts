import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, NgIf],
  templateUrl: './login.component.html',
})
export class LoginComponent {

  // Injection des services
  private authService = inject(AuthService);
  private router = inject(Router);

  // Variables liées aux champs du formulaire
  email: string = '';
  motDePasse: string = '';
  erreur: string = '';

  // Afficher/cacher le mot de passe
  afficherMotDePasse: boolean = false;

  onConnexion(): void {
    // Vérification que les champs ne sont pas vides
    if (!this.email || !this.motDePasse) {
      this.erreur = 'Tous les champs sont obligatoires';
      return;
    }

    // Connexion de l'utilisateur
    this.authService.connecter(this.email);

    // Redirection vers le dashboard
    this.router.navigate(['/dashboard']);
  }
}