import { Component, signal } from '@angular/core';
import { Button } from '../../shared/components/button';
import { RouterLink } from '@angular/router';
import { FormErrors } from '../../shared/components/form-errors';
import { Field, form, required, validate } from '@angular/forms/signals';
import { registerSchema } from './register-schema';

@Component({
  selector: 'app-register',
  imports: [Button, RouterLink, FormErrors, Field],
  templateUrl: './register.html',
  styleUrl: './register.css',
  host: {
    class: 'min-h-screen flex items-center justify-center bg-slate-100 p-4',
  },
})
export class Register {

  registerFormModel = signal({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  registerForm = form(this.registerFormModel, registerSchema);

  onSubmit(event: Event) {
    event.preventDefault();
    const data = this.registerForm().value();
    console.log('Registration data submitted:', data);
  }

}
