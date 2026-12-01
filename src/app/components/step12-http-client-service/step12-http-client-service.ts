import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { JokeService } from '../../shared/services/joke.service';

@Component({
  imports: [MatButtonModule, MatCardModule],
  selector: 'app-step12-http-client-service',
  styleUrl: './step12-http-client-service.css',
  templateUrl: './step12-http-client-service.html',
})
export class Step12HttpClientService {
  jokeService = inject(JokeService);
  dadJoke: string = '';
  chuckNorrisJoke: string = '';

  refreshDadJoke() {
    this.jokeService.getDadJokes().subscribe((data) => {
      this.dadJoke = data.joke;
      //console.log(this.dadJoke);
    });
  }

  refreshChuckNorrisJoke() {
    this.jokeService.getChuckNorrisJokes().subscribe((data) => {
      this.chuckNorrisJoke = data.value;
      //console.log(this.chuckNorrisJoke);
    });
  }
}
