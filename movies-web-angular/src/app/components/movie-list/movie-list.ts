import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { MovieApi } from '../../service/movie-api';
import { Movie, NewMovie } from '../../models/Movies';
import { StreamingChannel } from '../../models/StreamingChannels';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { MovieItem } from '../movie-item/movie-item';
import { MovieModal } from '../movie-modal/movie-modal';
import { ChannelModal } from '../channel-modal/channel-modal';

@Component({
  selector: 'app-movie-list',
  imports: [MovieItem, MovieModal, ChannelModal],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css'
})

export class MovieList implements OnInit, OnDestroy {
  movieList = signal<Movie[]>([]);
  channelList = signal<StreamingChannel[]>([]);
  toast = signal<{ testo: string; tipo: 'success' | 'danger' } | null>(null);
  selectedMovie = signal<Movie | null>(null); // film in modifica (null = nuovo film)
  private subscription: Subscription = new Subscription();
  private toastTimer?: ReturnType<typeof setTimeout>;
  constructor(private api: MovieApi) { }
  ngOnInit(): void {
    this.onGetMovieList();
    this.onGetChannelList();
  }
  onGetMovieList(): void {
    this.subscription.add(
      this.api.getMovieList().subscribe({
        next: (movieList: Movie[]): void => {
          this.movieList.set(movieList);
        },
        error: (e: HttpErrorResponse) => {
          throw Error(
            `Cannot connect to API: Error: ${e.status} - ${e.message}`
          );
        }
      })
    );
  }
  onGetChannelList(): void {
    this.subscription.add(
      this.api.getChannelList().subscribe({
        next: (channelList: StreamingChannel[]): void => {
          this.channelList.set(channelList);
          console.log(channelList);
        },
        error: (e: HttpErrorResponse) => {
          throw Error(
            `Cannot connect to API: Error: ${e.status} - ${e.message}`
          );
        }
      })
    );
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    clearTimeout(this.toastTimer);
  }

  // Toast di conferma/errore in basso a destra (Extra Point): sparisce dopo 4 secondi
  mostraToast(testo: string, tipo: 'success' | 'danger'): void {
    this.toast.set({ testo, tipo });
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast.set(null), 4000);
  }

  onDeleteMovie(movieId: number): void {
    this.subscription.add(
      this.api.deleteMovie(movieId).subscribe({
        error: (e: HttpErrorResponse) => {
          console.log(e)
          this.mostraToast('Errore: il film non è stato eliminato', 'danger');
        },
        complete: () => {
          this.mostraToast('Film eliminato', 'success');
          this.onGetMovieList();
        }
      })
    );
  }

  onAddMovie(movie: NewMovie) {
    this.subscription.add(
      this.api.addMovie(movie).subscribe({
        error: (e: HttpErrorResponse) => {
          console.log(e)
          this.mostraToast('Errore: il film non è stato creato', 'danger');
        },
        complete: (): void => {
          this.mostraToast('Film creato con successo', 'success');
          this.onGetMovieList();
        }
      })
    )
  }

  onAddChannel(name: string): void {
    this.subscription.add(
      this.api.addChannel(name).subscribe({
        error: (e: HttpErrorResponse) => {
          console.log(e)
          if (e.status === 403)
            this.mostraToast('Solo un admin è autorizzato ad aggiungere canali di streaming', 'danger');
          else if (e.status === 400 && e.error?.name)
            this.mostraToast(e.error.name[0], 'danger'); // es. nome già esistente
          else
            this.mostraToast('Errore: il canale non è stato aggiunto', 'danger');
        },
        complete: (): void => {
          this.mostraToast(`Canale "${name}" aggiunto`, 'success');
          this.onGetChannelList(); // così compare subito nel form del film
        }
      })
    )
  }

  // Pulsante "+": modale vuota per un nuovo film
  openAdd(): void {
    this.selectedMovie.set(null);
  }

  // Pulsante "Modifica" della card: modale precompilata con il film
  openEdit(movie: Movie): void {
    this.selectedMovie.set(movie);
  }

  onEditMovie(event: { id: number; data: NewMovie }): void {
    this.subscription.add(
      this.api.updateMovie(event.id, event.data).subscribe({
        error: (e: HttpErrorResponse) => {
          console.log(e)
          this.mostraToast('Errore: il film non è stato modificato', 'danger');
        },
        complete: (): void => {
          this.mostraToast('Film modificato con successo', 'success');
          this.onGetMovieList();
        }
      })
    )
  }



}