import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header';
import { PrinterWizardComponent } from './components/printer-wizard/printer-wizard';
import { MainBlockComponent } from './components/main-block/main-block';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, PrinterWizardComponent, MainBlockComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  title = 'ITPConnect-Front';
  showPrinterWizard = false;
  isAuthenticated = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Vérifier si l'utilisateur est déjà connecté
    this.checkAuthentication();
  }

  private checkAuthentication(): void {
    const token = localStorage.getItem('auth_token');
    const userEmail = localStorage.getItem('userEmail');
    const rememberMe = localStorage.getItem('rememberMe');
    
    // Si "Remember me" est coché et qu'il y a un email, on considère l'utilisateur comme connecté
    if (rememberMe === 'true' && userEmail) {
      this.isAuthenticated = true;
      if (this.router.url === '/login') {
        this.router.navigate(['/dashboard']);
      }
    } else {
      this.isAuthenticated = false;
      if (this.router.url !== '/login') {
        this.router.navigate(['/login']);
      }
    }
  }

  onAddPrinterClick(): void {
    this.showPrinterWizard = true;
  }

  onCloseWizard(): void {
    this.showPrinterWizard = false;
  }

  onWizardComplete(data: any): void {
    console.log('Configuration complète :', data);
    this.showPrinterWizard = false;
  }

  // Méthode pour se déconnecter
  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('rememberMe');
    this.isAuthenticated = false;
    this.router.navigate(['/login']);
  }
}