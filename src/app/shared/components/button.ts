import { Component, computed, input } from "@angular/core";

type ButtonVariant = 'primary' | 'secondary' | 'destructive' | 'link' | 'ghost' | 'icon';
type ButtonSize = 'sm' | 'md' | 'lg'

const variantClasses: Record<ButtonVariant, string> = {
 primary: 'bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-900',
  destructive: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-600',
  secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200 focus:ring-slate-500',
  ghost: 'bg-transparent text-slate-900 hover:bg-slate-100 focus:ring-slate-500',
  link: 'bg-transparent text-slate-900 underline-offset-4 hover:underline focus:ring-slate-500',
  icon: 'bg-transparent text-slate-900 hover:bg-slate-100 focus:ring-slate-500'
};

const sizeClasses: Record<ButtonSize, string> = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4 text-sm',
    lg: 'h-12 px-6 text-base',
};

const iconSizeClasses: Record<ButtonSize, string> = {
    sm: 'size-8',
    md: 'size-10',
    lg: 'size-12',
};

@Component({
    selector: 'button[appButton], a[appButton]',
    template: '<ng-content></ng-content>',
    host: {
        '[class]': 'hostClasses()',
        '[class.disabled]': 'disabled() || null',
        '[attr.disabled]': 'disabled() ? "disabled" : null',
    }
})

export class Button {
    readonly variant = input<ButtonVariant>('primary');
    readonly size = input<ButtonSize>('md');
    readonly disabled = input<boolean | undefined>(false);
    
    protected readonly hostClasses = computed(() => {
        const baseClasses = 'inline-flex cursor-pointer items-center justify-center font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:pointer-events-none';
        const variantClass = variantClasses[this.variant()];
        const sizeClass = sizeClasses[this.size()];
        return `${baseClasses} ${variantClass} ${sizeClass}`;
    })
}