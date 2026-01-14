import { Component, computed, input } from "@angular/core";
import { FieldState } from "@angular/forms/signals";

@Component({
    selector: 'app-error-messages',
    template: `
        @if (shouldShowErrors()) {
            @for (error of control().errors(); track error.kind) {
                <p class="mt-2 text-sm text-red-600 mt-1">{{ error.message }}</p>
            }
        }
    `
})
export class FormErrors {
    
    readonly control = input.required<FieldState<unknown>>();

    protected readonly shouldShowErrors = computed(() => {
        const field = this.control();
        return field.touched() && field.invalid();
    });

}