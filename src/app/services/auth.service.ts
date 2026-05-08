// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://localhost:5001/api/auth';

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<any> {
    // Simulation temporaire - remplacez par un vrai appel API
    const mockResponse = {
      success: true,
      token: 'mock-jwt-token-123456',
      user: {
        id: 1,
        email: email,
        name: 'Admin User'
      }
    };
    
    return of(mockResponse).pipe(delay(1000));
    
    // Version réelle :
    // return this.http.post(`${this.apiUrl}/login`, { email, password });
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('rememberMe');
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('auth_token');
  }

  getCurrentUser(): any {
    const userStr = localStorage.getItem('userEmail');
    return userStr ? { email: userStr } : null;
  }
}