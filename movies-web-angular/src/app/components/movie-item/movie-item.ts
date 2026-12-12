import { Component, InputSignal, input, EventEmitter, Output } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEllipsisVertical, faTrash, faPen } from '@fortawesome/free-solid-svg-icons';
import { Movie } from '../../models/Movies';

@Component({
  selector: 'app-movie-item',
  imports: [FontAwesomeModule],
  templateUrl: './movie-item.html',
  styleUrl: './movie-item.css',
})
export class MovieItem {
  faMenu = faEllipsisVertical;
  faTrash = faTrash;
  faPen = faPen;
  movie: InputSignal<Movie> = input.required();
  @Output() deleteMovieEvent: EventEmitter<Movie> = new EventEmitter();
  @Output() editMovieEvent: EventEmitter<Movie> = new EventEmitter();

  deleteMovie(): void {
    this.deleteMovieEvent.emit(this.movie());
  }

  editMovie(): void {
    this.editMovieEvent.emit(this.movie());
  }
}