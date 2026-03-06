import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
//  name:number = 42;

 nav = ['home','service','contact','about'];
 NomEntreprise: string = "Mega Soft Tech";
}
