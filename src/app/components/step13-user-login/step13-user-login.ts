import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../shared/services/user.service';
import { ICredentials } from '../../shared/interfaces/user.interface';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-step13-user-login',
  styleUrl: './step13-user-login.css',
  templateUrl: './step13-user-login.html',
})
export class Step13UserLogin {
  userService = inject(UserService);
  form = new FormGroup({
    username: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required),
  });

  onSubmit() {
    console.log(this.form.value);
    const credentials = this.form.value as ICredentials;
    this.userService.loginUser(credentials).subscribe({
      next: (response) => {
        console.log(response);
      },
      error: (error) => {
        console.log('Login Error', error);
      },
    });
  }
}
