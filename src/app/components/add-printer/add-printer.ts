/*import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-printer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-printer.html',
  styleUrls: ['./add-printer.css']
})
export class AddPrinterComponent {
  @Output() cancel = new EventEmitter<void>();
  @Output() testPrint = new EventEmitter<{ipAddress: string, port: number, zplCode: string}>();

  printer = {
    ipAddress: '',
    port: 9100, // Port par défaut pour les imprimantes réseau
    zplCode: '' // Nouveau champ pour le code ZPL
  };

  onTestPrint(): void {
    if (this.printer.ipAddress && this.printer.port) {
      this.testPrint.emit({
        ipAddress: this.printer.ipAddress,
        port: this.printer.port,
        zplCode: this.printer.zplCode
      });
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}*/
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-printer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-printer.html',
  styleUrls: ['./add-printer.css']
})
export class AddPrinterComponent {
  @Output() cancel = new EventEmitter<void>();
  @Output() next = new EventEmitter<any>();

  contrastOptions = Array.from({ length: 30 }, (_, i) => {
  const value = i + 1;
  return {
    value,
    label: `${value}`
  };
});

speedOptions = Array.from({ length: 10 }, (_, i) => {
  const value = i + 1;
  return {
    value,
    label: `"${value}"/s - ${(value * 2.5).toFixed(1)} cm/s`
  };
});

  printerConfig = {
  printerIp: '',
  labelType: 'care_label',
  resolution: 'ITP51x',
  mediaType: 'continuous',
  contrast: 27,
  speed: 4,
  r1r2Distance: 0,
  r1vDistance: 0
};


  // Méthodes pour les inputs range
  updateContrastValue(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.printerConfig.contrast = parseInt(input.value, 10);
  }

  updateSpeedValue(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.printerConfig.speed = parseInt(input.value, 10);
  }

  // Méthodes pour les inputs number (optionnelles - peuvent être supprimées si vous utilisez directement ngModel)
  updateR1R2Value(event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = parseFloat(input.value);
    this.printerConfig.r1r2Distance = isNaN(value) ? 0 : value;
  }

  updateR1VValue(event: Event): void {
    const input = event.target as HTMLInputElement;
    const value = parseFloat(input.value);
    this.printerConfig.r1vDistance = isNaN(value) ? 0 : value;
  }

  onNext(): void {
    // Émettre les données sans conversion
    this.next.emit({
      ...this.printerConfig
      // resolution est déjà une string comme "ITP51x"
    });
  }

  onCancel(): void {
    this.cancel.emit();
  }
}


