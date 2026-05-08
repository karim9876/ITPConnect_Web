import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reader-config',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reader-config.html',
  styleUrls: ['./reader-config.css']
})
export class ReaderConfigComponent {
  @Output() cancel = new EventEmitter<void>();
  @Output() next = new EventEmitter<any>();

  reader = {
    activation: 'no',
    IP_Name: '', // valeur par défaut réaliste
  };

  // Variable pour gérer l'état de validation
  formValid = true;
  errorMessage = '';

  onNext() {
    // Valider avant d'émettre
    if (this.validateForm()) {
      this.next.emit(this.reader);
    }
  }

  private validateForm(): boolean {
    // Réinitialiser
    this.formValid = true;
    this.errorMessage = '';

    // Si activation est "yes", l'adresse IP est obligatoire
    if (this.reader.activation === 'yes') {
      const ip = this.reader.IP_Name?.trim();
      
      if (!ip) {
        this.formValid = false;
        this.errorMessage = 'L\'adresse IP est obligatoire quand TagMaster est activé';
        return false;
      }
      
      // Validation optionnelle du format IP
      const ipPattern = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
      if (!ipPattern.test(ip)) {
        this.formValid = false;
        this.errorMessage = 'Format d\'adresse IP invalide';
        return false;
      }
    }
    
    return true;
  }

  // Méthode pour déclencher la validation quand l'utilisateur change l'activation
  onActivationChange() {
    // Réinitialiser l'IP si on passe de "yes" à "no"
    if (this.reader.activation === 'no') {
      this.reader.IP_Name = '';
    }
    this.validateForm();
  }
}