import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'login',
        loadComponent: () => import('./pages/login/login').then(l => l.Login)
    },
    {
        path: 'register',
        loadComponent: () => import('./pages/register/register').then(r => r.Register)
    },

    {
        path: '',
        loadComponent: () => import('./pages/main-layout').then(m => m.MainLayout),
        children: [
            {
                path: 'profile',
                loadComponent: () => import('./pages/profile/profile').then(p => p.Profile)
            },
            {
                path: 'cart',
                loadComponent: () => import('./pages/cart/cart').then(c => c.Cart)
            },
            {
                path: 'products',
                loadComponent: () => import('./pages/products/products').then(p => p.Products)
            }
        ]
    }
];
