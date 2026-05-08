import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PrintRequest {
  ipAddress: string;
  port: number;
  zplCode: string;
}

export interface PrintResponse {
  message: string;
  ipAddress?: string;
  port?: number;
  zplLength?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'https://localhost:5001/api';

  constructor(private http: HttpClient) { }


  // Nouvelle méthode pour l'impression
  printToZebra(printRequest: PrintRequest): Observable<PrintResponse> {
    return this.http.post<PrintResponse>(`${this.apiUrl}/print/print`, printRequest);
  }

  // Méthode pour tester la connexion
  testPrinterConnection(printRequest: PrintRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/print/test-connection`, printRequest);
  }
}