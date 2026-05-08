// printer.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PrinterConfiguration {
  printer: {
    printerIp: string;
    labelType: string;
    resolution: string;
    mediaType: string;
    contrast: number;
    speed: number;
    r1r2Distance: number;
    r1vDistance: number;
  };
  cutter: {
    activation: string;
    distance: number;
  };
  reader: {
    activation: string;
    IP_Name: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class PrinterService {
  private apiUrl = 'https://localhost:5001/api/printers'; // Ajustez l'URL selon votre API

  constructor(private http: HttpClient) {}

  savePrinterConfiguration(config: PrinterConfiguration): Observable<any> {
    return this.http.post(this.apiUrl, config);
  }

  getPrinters(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}