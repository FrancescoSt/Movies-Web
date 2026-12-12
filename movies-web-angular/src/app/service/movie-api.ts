import { inject, Injectable } from '@angular/core'; // NEW!
import { HttpClient } from '@angular/common/http'; // NEW!
import { Movie, NewMovie } from '../models/Movies'; // NEW!
import { Observable } from 'rxjs'; // NEW!
import { StreamingChannel } from '../models/StreamingChannels'; // NEW!

@Injectable({
  providedIn: 'root'
})

export class MovieApi {
  readonly API_URL: string = 'http://localhost:8000/api/v1'
  private http: HttpClient = inject(HttpClient)
  
  constructor() { }

  getMovieList(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.API_URL}/movies/`);
  }

  deleteMovie(movieId: number): Observable<Movie> {
    return this.http.delete<Movie>(`${this.API_URL}/movies/${movieId}/`)
  }

  addMovie(movie: NewMovie): Observable<Movie> {
    return this.http.post<Movie>(`${this.API_URL}/movies/`, movie)
  }

  getChannelList(): Observable<StreamingChannel[]> {
 return this.http.get<StreamingChannel[]>(
 `${this.API_URL}/streaming/`
 )
};

  // Nuovo canale di streaming (solo superuser, il backend rifiuta i nomi già esistenti)
  addChannel(name: string): Observable<StreamingChannel> {
    return this.http.post<StreamingChannel>(`${this.API_URL}/streaming/`, { name: name });
  }

  updateMovie(id: number, movie: NewMovie): Observable<Movie> {
  return this.http.patch<Movie>(`${this.API_URL}/movies/${id}/`, movie);
}

}
