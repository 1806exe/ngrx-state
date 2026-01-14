import { Component, signal } from '@angular/core';
import { Button } from '../../shared/components/button';
import { RouterLink } from '@angular/router';
import { Field, form, minLength, required } from '@angular/forms/signals';
import { FormErrors } from '../../shared/components/form-errors';
import { loginSchema } from './login-schema';


@Component({
  selector: 'app-login',
  imports: [Button, RouterLink, Field, FormErrors],
  templateUrl: './login.html',
  styleUrl: './login.css',
  host: {
    class: 'min-h-screen flex items-center justify-center bg-slate-100 p-4',
  },
})
export class Login {

  loginModel = signal({
    username: '',
    password: ''
  });

  loginForm = form(this.loginModel, loginSchema);


  onSubmit(event: Event) {
    event.preventDefault();
    const data = this.loginForm().value();
    console.log('Login data submitted:', data);
  }

}
