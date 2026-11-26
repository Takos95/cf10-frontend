import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Step2PersonTable } from './components/step2-person-table/step2-person-table';
import { Step3PersonTableInput } from './components/step3-person-table-input/step3-person-table-input';
import { Step4ForDirective } from './components/step4-for-directive/step4-for-directive';
import { Step5EventBind } from './components/step5-event-bind/step5-event-bind';
import { Person } from './shared/interfaces/person';

@Component({
  imports: [
    Step2PersonTable,
    Step3PersonTableInput,
    Step4ForDirective,
    Step5EventBind,
    RouterOutlet,
  ],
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

  person1: Person = {
    firstname: 'Tommy',
    lastname: 'Krnss',
    email: 'tommy@aueb.gr',
  };

  person2: Person = {
    firstname: 'Tom',
    lastname: 'Bombandil',
    email: 'tombob@aueb.gr',
  };
}
