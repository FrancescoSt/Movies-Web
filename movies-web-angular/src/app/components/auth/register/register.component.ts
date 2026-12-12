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

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnDestroy {
  private subscription: Subscription = new Subscription();
  registerForm: FormGroup;

  // Toast di errore, come nel login
  toast = signal<string | null>(null);
  private toastTimer?: ReturnType<typeof setTimeout>;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.formBuilder.group(
      {
        username: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password1: ['', Validators.required],
        password2: ['', Validators.required]
      },
      { validators: passwordsUguali('password1', 'password2') }
    );
  }

  onRegister(): void {
    const { username, email, password1, password2 } = this.registerForm.value;

    this.subscription.add(
      this.authService
        .register(username, email, password1, password2)
        .subscribe({
          next: response => {
            // Con ACCOUNT_EMAIL_VERIFICATION = 'none' il backend restituisce
            // subito il token: l'utente risulta già loggato
            localStorage.setItem(
              'token',
              response['key' as keyof typeof response]
            );
            localStorage.setItem('username', username);
            this.router.navigateByUrl('/');
            this.registerForm.reset();
          },
          error: (e: HttpErrorResponse) => {
            console.log(`Error: ${e}`);
            this.mostraToast(
              e.status === 0
                ? 'Impossibile contattare il server'
                : e.status === 400
                  ? messaggiErrore(e.error, 'Dati di registrazione non validi')
                  : `Errore ${e.status} durante la registrazione`
            );
          }
        })
    );
  }

  mostraToast(testo: string): void {
    this.toast.set(testo);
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
  }
}
