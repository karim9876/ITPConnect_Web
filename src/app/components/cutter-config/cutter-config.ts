import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cutter-config',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cutter-config.html',
  styleUrls: ['./cutter-config.css']
})
export class CutterConfigComponent {

  @Output() cancel = new EventEmitter<void>();
  @Output() next = new EventEmitter<any>();

  cutter = {
    activation: 'yes',
    distance: 11.25
  };

  onNext() {
    this.next.emit(this.cutter);
  }
}
