import { Component } from '@angular/core';
import { email } from '@angular/forms/signals';

@Component({
  imports: [],
  selector: 'app-step2-person-table',
  styleUrl: './step2-person-table.css',
  templateUrl: './step2-person-table.html',
})
export class Step2PersonTable {
  user = {
    firstname: 'Takos',
    lastname: 'Krnss',
    email: 'takos@aueb.gr',
  };
}
