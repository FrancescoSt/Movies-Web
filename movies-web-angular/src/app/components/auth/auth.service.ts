import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  readonly API_URL: string = 'http://localhost:8000/api/v1/dj-rest-auth';
  readonly PASSWORD_RESET_URL: string = 'http://localhost:8000/api/v1/password-reset/';
  private http: HttpClient = inject(HttpClient);

  constructor() {}

  // L'utente può scrivere lo username oppure l'email: se c'è una "@"
  // la invio come email, altrimenti come username
  login(usernameOrEmail: string, password: string): Observable<object> {
    const credenziali = usernameOrEmail.includes('@')
      ? { email: usernameOrEmail, password: password }
      : { username: usernameOrEmail, password: password };
    return this.http.post<object>(`${this.API_URL}/login/`, credenziali);
  };

  // Dati dell'utente loggato (username ed email veri)
  getUser(): Observable<{ username: string; email: string }> {
    return this.http.get<{ username: string; email: string }>(
      `${this.API_URL}/user/`
    );
  };

  register(
    username: string,
    email: string,
    password1: string,
    password2: string
  ): Observable<object> {
    return this.http.post<object>(`${this.API_URL}/registration/`, {
      username: username,
      email: email,
      password1: password1,
      password2: password2
    });
  };

  changePassword(
    oldPassword: string,
    newPassword1: string,
    newPassword2: string
  ): Observable<object> {
    return this.http.post<object>(`${this.API_URL}/password/change/`, {
      old_password: oldPassword,
      new_password1: newPassword1,
      new_password2: newPassword2
    });
  };

  // Password dimenticata: l'utente indica la sua email e sceglie subito
  // la nuova password, senza ricevere nessun link via email
  resetPassword(
    email: string,
    newPassword1: string,
    newPassword2: string
  ): Observable<object> {
    return this.http.post<object>(this.PASSWORD_RESET_URL, {
      email: email,
      new_password1: newPassword1,
      new_password2: newPassword2
    });
  };

  logout(): Observable<object> {
    return this.http.post(`${this.API_URL}/logout/`, {});
  };
}
