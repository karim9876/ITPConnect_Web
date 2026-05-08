import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Mode = 'PO' | 'ID' | 'RECTO' | 'VERSO' | null;
type LabelType = 'CARE1' | 'CARE2' | 'STICKER' | null;

@Component({
  selector: 'app-main-block',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './main-block.html',
  styleUrls: ['./main-block.css']
})
export class MainBlockComponent {

  customer = '';
  mode: Mode = null;

  poNumber = '';
  idValue = '';

  folderName = '';
  filesCount = 0;

  selectedLabel: LabelType = null;
  isEditing = false;

    labels: { id: LabelType; name: string }[] = [
      { id: 'CARE1', name: 'Care label 1 - RFID' },
      { id: 'CARE2', name: 'Care label 2' },
      { id: 'STICKER', name: 'Sticker' }
    ];

   private labelsBackup: { id: LabelType; name: string }[] = [];


  get isImportRtp(): boolean {
    return this.customer === 'importRtp';
  }

  selectMode(mode: Mode) {
    this.mode = mode;
  }

  resetFolder() {
    this.folderName = '';
    this.filesCount = 0;
  }
  onFolderSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const files = input.files;

    if (!files || files.length === 0) {
      this.resetFolder();
      return;
    }

    const allowedExtensions = ['png', 'jpg', 'jpeg', 'bmp', 'pdf'];

    const validFiles = Array.from(files).filter(file => {
      const ext = file.name.split('.').pop()?.toLowerCase();
      return ext && allowedExtensions.includes(ext);
    });

    if (validFiles.length === 0) {
      this.resetFolder();
      alert('No valid image files found (png, jpg, jpeg, bmp, pdf)');
      return;
    }

    this.filesCount = validFiles.length;

    const firstFile = validFiles[0] as any;
    this.folderName = firstFile.webkitRelativePath.split('/')[0];
  }


  get canSubmit(): boolean {

    if (this.isImportRtp) {
      return (
        (this.mode === 'RECTO' || this.mode === 'VERSO') &&
        this.filesCount > 0
      );
    }

    if (this.mode === 'PO') {
      return this.customer !== '' && this.poNumber.trim() !== '';
    }

    if (this.mode === 'ID') {
      return this.customer !== '' && this.idValue.trim() !== '';
    }

    return false;
  }

  submit() {
    if (!this.canSubmit) return;

    if (this.isImportRtp) {
      console.log('Import RTPs', {
        side: this.mode,
        folder: this.folderName,
        filesCount: this.filesCount
      });
    } else {
      console.log('Download', {
        customer: this.customer,
        mode: this.mode,
        value: this.mode === 'PO' ? this.poNumber : this.idValue
      });
    }
  }
  //Printer
    selectLabel(label: LabelType) {
      if (this.isEditing) return;

      this.selectedLabel =
        this.selectedLabel === label ? null : label;
    }

    startEdit() {
      this.labelsBackup = JSON.parse(JSON.stringify(this.labels));
      this.selectedLabel = null;
      this.isEditing = true;
    }


    cancelEdit() {
      this.labels = JSON.parse(JSON.stringify(this.labelsBackup));
      this.selectedLabel = null;
      this.isEditing = false;
    }


      confirmEdit() {
        this.isEditing = false;
      }

      removeLabel(index: number) {
        if (!this.isEditing) return;
        this.labels.splice(index, 1);
      }

}
