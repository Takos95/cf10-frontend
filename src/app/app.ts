import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-introduction');
  //step 1 one wy binding
  name = 'Takos';

  user = {
    firstname: 'Bob',
    lastname: 'Dylan',
    email: 'bobdylan@aueb.gr',
  };
}
