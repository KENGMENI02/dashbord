import { Injectable } from '@angular/core';

@Injectable()
// ⚠️ PAS de providedIn: 'root' — ce service est LOCAL
// Il doit être déclaré dans providers: [NotificationService]
// dans chaque composant qui l'utilise
export class NotificationService {

  messages: string[] = [];

  // Ajoute un message de notification
  ajouterNotification(message: string): void {
    this.messages.push(message);
  }

  // Efface tous les messages
  effacerNotifications(): void {
    this.messages = [];
  }
}