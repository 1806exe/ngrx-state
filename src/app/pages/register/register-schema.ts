import { schema, required, validate } from "@angular/forms/signals";

export type RegisterFormModel = {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
};


export const registerSchema = schema<RegisterFormModel>((path) => {
    required(path.username, {message: 'Username is required'});
    required(path.email, {message: 'Email is required'});
    required(path.password, {message: 'Password is required'});
    required(path.confirmPassword, {message: 'Confirm Password is required'});

    validate(path.confirmPassword, ({value, valueOf}) => {
      const password = valueOf(path.password);
      const confirmPassword = value();

      if (!password) {
        return null; 
      }

      if (password !== confirmPassword) {
        return { message: 'Passwords do not match', kind: 'mismatch' };
      }
      return null;

    });
});