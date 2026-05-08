// printer-wizard.ts (mise à jour)
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddPrinterComponent } from '../add-printer/add-printer';
import { CutterConfigComponent } from '../cutter-config/cutter-config';
import { ReaderConfigComponent } from '../reader-config/reader-config';
import { PrinterService } from '../../services/printer.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-printer-wizard',
  standalone: true,
  imports: [CommonModule, AddPrinterComponent, CutterConfigComponent, ReaderConfigComponent],
  templateUrl: './printer-wizard.html',
  styleUrls: ['./printer-wizard.css']
})
export class PrinterWizardComponent {
  @Output() close = new EventEmitter<void>();
  @Output() complete = new EventEmitter<any>();

  currentStep: 'printer' | 'cutter' | 'reader' = 'printer';
  printerData: any = null;
  cutterData: any = null;
  readerData: any = null;
  
  // Injection des services
  private printerService = inject(PrinterService);
  private router = inject(Router);

  // Pour gérer l'état de chargement
  isLoading = false;
  errorMessage: string | null = null;

  // --- Étape 1: Add Printer ---
  onPrinterNext(data: any): void {
    this.printerData = data;
    this.currentStep = 'cutter';
  }

  onPrinterCancel(): void {
    this.close.emit();
  }

  // --- Étape 2: Cutter Config ---
  onCutterNext(data: any): void {
    this.cutterData = data;
    this.currentStep = 'reader';
  }

  onCutterCancel(): void {
    this.currentStep = 'printer';
  }

  // --- Étape 3: Reader Config ---
  onReaderNext(data: any): void {
    this.readerData = data;
    this.saveConfiguration();
  }

  onReaderCancel(): void {
    this.currentStep = 'cutter';
  }

  // Nouvelle méthode pour sauvegarder

  private saveConfiguration(): void {
    this.isLoading = true;
    this.errorMessage = null;

    // Créer l'objet avec 'request' mais extraire le contenu pour le service
    const requestData = {
      request: {
        printer: this.printerData,
        cutter: this.cutterData,
        reader: this.readerData,
        createdAt: new Date().toISOString()
      }
    };

    // Log pour débogage
    console.log('Données complètes:', JSON.stringify(requestData, null, 2));
    console.log('Données envoyées au service:', requestData.request);

    // Envoyer seulement requestData.request au service (sans l'enveloppe 'request')
    this.printerService.savePrinterConfiguration(requestData.request).subscribe({
      next: (response) => {
        this.isLoading = false;
        console.log('Imprimante enregistrée avec succès:', response);
        
        // Émettre l'événement de complétion
        this.complete.emit(requestData);
        
        this.close.emit();
        alert('Imprimante ajoutée avec succès!');
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Erreur lors de l\'enregistrement: ' + error.message;
        console.error('Erreur:', error);
      }
    });
  }
}