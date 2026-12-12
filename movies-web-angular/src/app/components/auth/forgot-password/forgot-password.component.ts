import { Component, OnDestroy, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { AuthService } from '../auth.service';
import { messaggiErrore, passwordsUguali } from '../password.validators';

// Password dimenticata: dopo il popup di conferma nel login, l'utente arriva
// qui, scrive la sua email e sceglie subito la nuova password (nessuna email)
@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css'
})
export class ForgotPasswordComponent implements OnDestroy {
  private subscription: Subscription = new Subscription();
  forgotPasswordForm: FormGroup;

  // Toast: verde se la password è stata reimpostata, rosso in caso di errore
  toast = signal<{ testo: string; successo: boolean } | null>(null);
  private toastTimer?: ReturnType<typeof setTimeout>;
  private redirectTimer?: ReturnType<typeof setTimeout>;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    // Email dell'utente e nuova password scritta due volte
    this.forgotPasswordForm = this.formBuilder.group(
      {
        email: ['', [Validators.required, Validators.email]],
        newPassword1: ['', Validators.required],
        newPassword2: ['', Validators.required]
      },
      { validators: passwordsUguali('newPassword1', 'newPassword2') }
    );
  }

  onResetPassword(): void {
    const { email, newPassword1, newPassword2 } = this.forgotPasswordForm.value;

    this.subscription.add(
      this.authService
        .resetPassword(email, newPassword1, newPassword2)
        .subscribe({
          next: () => {
            this.mostraToast('Password reimpostata, ora puoi fare il login', true);
            this.forgotPasswordForm.reset();
            this.redirectTimer = setTimeout(
              () => this.router.navigateByUrl('/login'),
              2000
            );
          },
          error: (e: HttpErrorResponse) => {
            console.log(`Error: ${e}`);
            this.mostraToast(
              e.status === 0
                ? 'Impossibile contattare il server'
                : e.status === 400
                  ? messaggiErrore(e.error, 'Dati non validi')
                  : `Errore ${e.status} durante il reset della password`,
              false
            );
          }
        })
    );
  }

  mostraToast(testo: string, successo: boolean): void {
    this.toast.set({ testo, successo });
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast.set(null), 8000);
  }

  chiudiToast(): void {
    clearTimeout(this.toastTimer);
    this.toast.set(null);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    clearTimeout(this.toastTimer);
    clearTimeout(this.redirectTimer);
  }
}
