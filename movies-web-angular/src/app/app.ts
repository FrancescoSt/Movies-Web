import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LogoutComponent } from './components/auth/logout/logout.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LogoutComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('web');
  private router: Router = inject(Router);

  constructor() {
    // Quando un modal Bootstrap inizia a chiudersi, tolgo il focus dal bottone
    // cliccato (es. "Create", "Logout"): altrimenti Bootstrap mette
    // aria-hidden sul modal mentre il bottone ha ancora il focus e il browser
    // mostra il warning "Blocked aria-hidden on an element...". Vale per tutti i modal.
    document.addEventListener('hide.bs.modal', (event: Event) => {
      const attivo = document.activeElement;
      if (attivo instanceof HTMLElement && (event.target as Element).contains(attivo)) {
        attivo.blur();
      }
    });
  }

  isUserLogged(): boolean {
    return !!localStorage.getItem('token');
  }

  isLoginPage(): boolean {
    return this.router.url.startsWith('/login');
  }

  username(): string {
    return localStorage.getItem('username') ?? '';
  }
}
