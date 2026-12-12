import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Validatore del form: i due campi password indicati devono coincidere.
// Usato sia nella registrazione sia nel cambio password.
export function passwordsUguali(campo1: string, campo2: string): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const password1 = group.get(campo1)?.value;
    const password2 = group.get(campo2)?.value;
    return password1 && password2 && password1 !== password2
      ? { passwordDiverse: true }
      : null;
  };
}

// Il backend restituisce gli errori per campo, es. { "email": ["..."] }:
// li unisco in un unico testo da mostrare nel toast
export function messaggiErrore(errore: unknown, predefinito: string): string {
  if (errore && typeof errore === 'object') {
    const messaggi = Object.values(errore as Record<string, unknown>).flat();
    if (messaggi.length > 0) {
      return messaggi.join(' ');
    }
  }
  return predefinito;
}
