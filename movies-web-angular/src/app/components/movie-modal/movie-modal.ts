import { Component, ElementRef, EventEmitter, InputSignal, Output, ViewChild, effect, input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { StreamingChannel } from '../../models/StreamingChannels';
import { Movie, NewMovie } from '../../models/Movies';

@Component({
  selector: 'app-movie-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './movie-modal.html',
  styleUrl: './movie-modal.css'
})
export class MovieModal {
  addMovieForm: FormGroup;
  channelList: InputSignal<StreamingChannel[]> = input.required<StreamingChannel[]>();
  movieToEdit: InputSignal<Movie | null> = input<Movie | null>(null);
  @Output() addMovieEvent: EventEmitter<NewMovie> = new EventEmitter();
  @Output() editMovieEvent: EventEmitter<{ id: number; data: NewMovie }> = new EventEmitter();
  @ViewChild('closeBtn') closeBtn!: ElementRef<HTMLButtonElement>;

  tentatoInvio = false;

  // Nomi leggibili dei campi obbligatori, usati nel riepilogo errori
  etichette: Record<string, string> = {
    title: 'Titolo',
    subtitle: 'Sottotitolo',
    director: 'Regista',
    description: 'Descrizione',
    streaming_channel_ids: 'Canali di streaming'
  };

  constructor(private formBuilder: FormBuilder) {
    // Campi allineati al MovieSerializer del backend
    this.addMovieForm = this.formBuilder.group({
      title: ['', [Validators.required, Validators.maxLength(250)]],
      subtitle: ['', [Validators.required, Validators.maxLength(250)]],
      director: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.maxLength(1000)]],
      streaming_channel_ids: [[], Validators.required],
    });

    effect(() => {
      const movie = this.movieToEdit();
      if (movie) {
        this.addMovieForm.reset({
          title: movie.title,
          subtitle: movie.subtitle,
          director: movie.director,
          description: movie.description,
          streaming_channel_ids: movie.streaming_channels.map(c => c.id)
        });
        this.tentatoInvio = false;
      }
      else
        this.resetForm();
    });
  }

  resetForm(): void {
    this.addMovieForm.reset({
      title: '',
      subtitle: '',
      director: '',
      description: '',
      streaming_channel_ids: []
    });
    this.tentatoInvio = false;
  }

  campoNonValido(nome: string): boolean {
    const campo = this.addMovieForm.get(nome);
    return !!campo && campo.invalid && campo.touched;
  }

  campiMancanti(): string[] {
    return Object.keys(this.etichette)
      .filter(nome => this.addMovieForm.get(nome)?.hasError('required'))
      .map(nome => this.etichette[nome]);
  }

  onSubmit(): void {
    this.tentatoInvio = true;
    if (this.addMovieForm.invalid) {
      this.addMovieForm.markAllAsTouched();
      return;
    }
    const movie = this.movieToEdit();
    if (movie)
      this.editMovieEvent.emit({ id: movie.id, data: this.addMovieForm.value });
    else
      this.addMovieEvent.emit(this.addMovieForm.value);
    this.closeBtn.nativeElement.click(); // chiude la modale (e chiama resetForm)
  }
}