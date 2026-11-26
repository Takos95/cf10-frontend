import { Component } from '@angular/core';
import { Person } from '../../shared/interfaces/person';
import { Step3PersonTableInput } from '../step3-person-table-input/step3-person-table-input';

@Component({
  imports: [Step3PersonTableInput],
  selector: 'app-step4-for-directive',
  styleUrl: './step4-for-directive.css',
  templateUrl: './step4-for-directive.html',
})
export class Step4ForDirective {
  persons: Person[] = [
    { firstname: 'Burty', lastname: 'Champerlen', email: 'bchamperlen0@cisco.com' },
    { firstname: 'Eben', lastname: 'Storer', email: 'estorer1@intel.com' },
    { firstname: 'Monroe', lastname: 'Vale', email: 'mvale2@techcrunch.com' },
    { firstname: 'Chrisse', lastname: 'Antic', email: 'cantic3@buzzfeed.com' },
    { firstname: 'Patrica', lastname: 'Crosen', email: 'pcrosen4@theguardian.com' },
    { firstname: 'Rachel', lastname: 'Fallis', email: 'rfallis5@columbia.edu' },
    { firstname: 'Zuzana', lastname: 'Blissett', email: 'zblissett6@biglobe.ne.jp' },
    { firstname: 'Joey', lastname: 'Crossley', email: 'jcrossley7@sciencedirect.com' },
    { firstname: 'Seth', lastname: 'Standbridge', email: 'sstandbridge8@github.com' },
    { firstname: 'Arlinda', lastname: 'Mohan', email: 'amohan9@hhs.gov' },
    { firstname: 'Cecilla', lastname: 'Dinning', email: 'cdinninga@umn.edu' },
    { firstname: 'Gabrila', lastname: 'Gorgl', email: 'ggorglb@google.de' },
    { firstname: 'Robbie', lastname: 'Preist', email: 'rpreistc@a8.net' },
    { firstname: 'Lana', lastname: 'Prophet', email: 'lprophetd@eventbrite.com' },
    { firstname: 'Walther', lastname: 'Roubottom', email: 'wroubottome@adobe.com' },
    { firstname: 'Evanne', lastname: 'Reasun', email: 'ereasunf@guardian.co.uk' },
    { firstname: 'Nannette', lastname: 'Critten', email: 'ncritteng@china.com.cn' },
    { firstname: 'Juli', lastname: 'Scimonelli', email: 'jscimonellih@flavors.me' },
    { firstname: 'Maxie', lastname: 'Eggle', email: 'megglei@boston.com' },
    { firstname: 'Harli', lastname: 'Valenti', email: 'hvalentij@digg.com' },
  ];
}
