import { Component, OnDestroy, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { AuthService } from '../auth.service';
import { messaggiErrore, passwordsUguali } from '../password.validators';

@Component({
  selector: 'app-change-password',
  imports: [ReactiveFormsModule],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.css'
})
export class ChangePasswordComponent implements OnDestroy {
  private subscription: Subscription = new Subscription();
  changePasswordForm: FormGroup;

  // Toast: verde se la password è stata cambiata, rosso in caso di errore
  toast = signal<{ testo: string; successo: boolean } | null>(null);
  private toastTimer?: ReturnType<typeof setTimeout>;
  private redirectTimer?: ReturnType<typeof setTimeout>;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.changePasswordForm = this.formBuilder.group(
      {
        oldPassword: ['', Validators.required],
        newPassword1: ['', Validators.required],
        newPassword2: ['', Validators.required]
      },
      { validators: passwordsUguali('newPassword1', 'newPassword2') }
    );
  }

  onChangePassword(): void {
    const { oldPassword, newPassword1, newPassword2 } =
      this.changePasswordForm.value;

    this.subscription.add(
      this.authService
        .changePassword(oldPassword, newPassword1, newPassword2)
        .subscribe({
          next: () => {
            // Il token resta valido: l'utente rimane loggato
            this.mostraToast('Password aggiornata con successo', true);
            this.changePasswordForm.reset();
            this.redirectTimer = setTimeout(
              () => this.router.navigateByUrl('/'),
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
                  : `Errore ${e.status} durante il cambio password`,
              false
            );
          }
        })
    );
  }

  mostraToast(testo: string, successo: boolean): void {
    this.toast.set({ testo, successo });
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast.set(null), 6000);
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
