import { Component, ElementRef, EventEmitter, InputSignal, Output, ViewChild, input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { StreamingChannel } from '../../models/StreamingChannels';

@Component({
  selector: 'app-channel-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './channel-modal.html',
  styleUrl: './channel-modal.css'
})
export class ChannelModal {
  addChannelForm: FormGroup;
  channelList: InputSignal<StreamingChannel[]> = input.required<StreamingChannel[]>();
  @Output() addChannelEvent: EventEmitter<string> = new EventEmitter();
  @ViewChild('closeBtn') closeBtn!: ElementRef<HTMLButtonElement>;

  giaEsistente = false; // il nome scritto è già nella lista dei canali

  constructor(private formBuilder: FormBuilder) {
    this.addChannelForm = this.formBuilder.group({
      name: ['', [Validators.required, Validators.maxLength(250)]]
    });
  }

  resetForm(): void {
    this.addChannelForm.reset({ name: '' });
    this.giaEsistente = false;
  }

  campoNonValido(): boolean {
    const campo = this.addChannelForm.get('name');
    return !!campo && campo.invalid && campo.touched;
  }

  onSubmit(): void {
    this.addChannelForm.markAllAsTouched();
    const nome: string = (this.addChannelForm.value.name ?? '').trim();
    if (!nome) {
      this.addChannelForm.get('name')?.setErrors({ required: true });
      return;
    }
    if (this.addChannelForm.invalid) return;

    // Controllo nei canali già caricati, senza distinguere maiuscole/minuscole
    // (il backend fa comunque lo stesso controllo)
    this.giaEsistente = this.channelList()
      .some(c => c.name.trim().toLowerCase() === nome.toLowerCase());
    if (this.giaEsistente) return;

    this.addChannelEvent.emit(nome);
    this.closeBtn.nativeElement.click(); // chiude il popup (e chiama resetForm)
  }
}
