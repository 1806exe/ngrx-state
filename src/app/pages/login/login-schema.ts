import { minLength, required, schema } from "@angular/forms/signals";

export type LoginFormModel = {
    username: string;
    password: string;
};

export const loginSchema = schema<LoginFormModel>((path) => {
    required(path.username, {message: 'Username is required'});
    required(path.password, {message: 'Password is required'});
    minLength(path.password, 8, {message: 'Password must be at least 8 characters long'});
});