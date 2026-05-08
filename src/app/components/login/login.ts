// src/app/components/login/login.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  credentials = {
    email: 'admin@etic.com',
    password: 'password123',
    rememberMe: true
  };
  //test
  showPassword = false;
  isLoading = false;
  currentLang = 'en';

  private authService = inject(AuthService);
  private router = inject(Router);

  onLogin(): void {
    if (this.isLoading) return;

    this.isLoading = true;
    
    this.authService.login(this.credentials.email, this.credentials.password).subscribe({
      next: (response) => {
        this.isLoading = false;
        
        if (response.success) {
          // Sauvegarder le token
          localStorage.setItem('auth_token', response.token);
          
          // Sauvegarder si "Remember me" est coché
          if (this.credentials.rememberMe) {
            localStorage.setItem('rememberMe', 'true');
            localStorage.setItem('userEmail', this.credentials.email);
          }
          
          // Redirection vers le dashboard
          this.router.navigate(['/dashboard']);
        } else {
          alert('Email ou mot de passe incorrect');
        }
      },
      error: (error) => {
        this.isLoading = false;
        console.error('Erreur de connexion:', error);
        alert('Erreur de connexion au serveur');
      }
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onForgotPassword(event: Event): void {
    event.preventDefault();
    alert('Fonctionnalité "Mot de passe oublié" à implémenter');
  }

  changeLanguage(lang: string): void {
    this.currentLang = lang;
    // Implémentez la logique de traduction si nécessaire
  }
}