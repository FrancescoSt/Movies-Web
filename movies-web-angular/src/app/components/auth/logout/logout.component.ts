import { Component, OnDestroy, inject } from '@angular/core';
import { AuthService } from '../auth.service';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-logout',
  imports: [],
  templateUrl: './logout.component.html',
  styleUrl: './logout.component.css'
})
export class LogoutComponent implements OnDestroy {
  private authService: AuthService = inject(AuthService);
  private router: Router = inject(Router);
  private subscription: Subscription = new Subscription();

  onLogout(): void {
    this.subscription.add(
      this.authService.logout().subscribe({
        next: () => this.pulisciEVaiAlLogin(),
        error: (e: HttpErrorResponse) => {
          // Anche se il server non risponde o il token era già scaduto,
          // per l'utente il logout deve riuscire comunque
          console.error(`An Error occurred: ${e}`);
          this.pulisciEVaiAlLogin();
        }
      })
    );
  }

  private pulisciEVaiAlLogin(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.router.navigate(['/login']);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe()
  }
}
