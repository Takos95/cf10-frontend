import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { JokeService } from '../../shared/services/joke.service';
import { Observable } from 'rxjs';
import { DadJoke } from '../../shared/interfaces/joke.interface';

@Component({
  imports: [MatButtonModule, MatCardModule, CommonModule],
  selector: 'app-step12-http-client-service',
  styleUrl: './step12-http-client-service.css',
  templateUrl: './step12-http-client-service.html',
})
export class Step12HttpClientService {
  jokeService = inject(JokeService);
  dadJoke?: string = '';
  chuckNorrisJoke?: string = '';

  dadJoke$!: Observable<DadJoke>;

  refreshDadJoke() {
    // this.jokeService.getDadJokes().subscribe((data) => {
    //   this.dadJoke = data.joke;
    //   console.log(this.dadJoke);
    // });           without observable or signal

    this.dadJoke$ = this.jokeService.getDadJokes();
    this.dadJoke$.subscribe((data) => {
      console.log(data);
    });
  }

  chuckJokeSignal = this.jokeService.chuckJoke;

  refreshChuckNorrisJoke() {
    // this.jokeService.getChuckNorrisJokes().subscribe((data) => {
    //   this.chuckNorrisJoke = data.value;
    //   console.log(this.chuckNorrisJoke);        without observable or signal
    // });

    this.jokeService.getChuckNorrisJokes().subscribe({
      next: (data) => {
        this.chuckJokeSignal.set(data.value);
      },
    });
  }
}
