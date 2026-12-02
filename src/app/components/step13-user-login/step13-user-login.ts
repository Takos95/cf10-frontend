import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-step13-user-login',
  styleUrl: './step13-user-login.css',
  templateUrl: './step13-user-login.html',
})
export class Step13UserLogin {
  form = new FormGroup({
    username: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required),
  });

  onSubmit() {
    console.log(this.form.value);
  }
}
