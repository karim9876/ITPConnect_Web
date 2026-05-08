import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html', // Assurez-vous que c'est le bon nom de fichier
  styleUrls: ['./header.css']
})
export class HeaderComponent {
  menuOpen = false;
  @Output() addPrinterClick = new EventEmitter<void>();

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  // Ajoutez cette méthode manquante
  onAddPrinter(): void {
    this.addPrinterClick.emit();
    this.menuOpen = false; // Fermer le menu mobile après clic
  }
}