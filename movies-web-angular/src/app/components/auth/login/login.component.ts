import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../auth.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit, OnDestroy {
  private subscription: Subscription = new Subscription();
  loginForm: FormGroup;
  returnUrl: string = '';

  // Toast di errore (Extra Point)
  toast = signal<string | null>(null);
  private toastTimer?: ReturnType<typeof setTimeout>;

  constructor(
    private formBuilder: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.formBuilder.group({
      username: [''],
      password: ['']
    });
  }

  ngOnInit(): void {
    this.returnUrl =
      this.activatedRoute.snapshot.queryParams['returnUrl'] || '/';
  }

  // Confermato il popup "Password dimenticata?": vado al form della nuova password
  onConfermaResetPassword(): void {
    this.router.navigate(['/password-reset']);
  }

  onLogin(): void {
    const usernameOrEmail: string = this.loginForm.value.username;

    this.subscription.add(
      this.authService
        .login(usernameOrEmail, this.loginForm.value.password)
        .subscribe({
          next: response => {
            localStorage.setItem(
              'token',
              response['key' as keyof typeof response]
            );
            this.salvaUsernameEProsegui(usernameOrEmail);
          },
          error: (e: HttpErrorResponse) => {
            console.log(`Error: ${e}`);
            this.mostraToast(
              e.status === 0
                ? 'Impossibile contattare il server'
                : e.status === 400
                  ? 'Username/email o password errati'
                  : `Errore ${e.status} durante il login`
            );
          }
        })
    );
  }

  // Chiede al backend lo username vero, così la navbar mostra sempre
  // "Benvenuto <username>" anche se l'utente è entrato con l'email
  private salvaUsernameEProsegui(usernameOrEmail: string): void {
    this.subscription.add(
      this.authService.getUser().subscribe({
        next: user => {
          localStorage.setItem('username', user.username);
          this.vaiAvanti();
        },
        error: () => {
          // Se la chiamata fallisce non blocco il login: uso quanto scritto,
          // togliendo l'eventuale dominio dell'email
          localStorage.setItem('username', usernameOrEmail.split('@')[0]);
          this.vaiAvanti();
        }
      })
    );
  }

  private vaiAvanti(): void {
    this.router.navigateByUrl(this.returnUrl);
    this.loginForm.reset();
  }

  mostraToast(testo: string): void {
    this.toast.set(testo);
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast.set(null), 4000);
  }

  chiudiToast(): void {
    clearTimeout(this.toastTimer);
    this.toast.set(null);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    clearTimeout(this.toastTimer);
  }
}
