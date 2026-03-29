import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Products } from './products/products';
import { authGuard } from '../shared/guards/auth.guard';

export const routes: Routes = [
    {
        path: 'login',
        loadComponent: () => import('./login/login')
            .then(m => m.Login)
    },
    {
        path: 'manage',
        canActivate: [authGuard],
        loadComponent: () => import('./manage/home-manage/home-manage')
            .then(m => m.HomeManage)
    },
    {
        path: 'products',
        loadComponent: () => import('./products/products')
            .then(m => m.Products)
    },
    {
        path: 'manage/category',
        canActivate: [authGuard],
        loadComponent: () => import('./category/page/category')
            .then(m => m.Category)
    },
    {
        path: 'manage/brand',
        canActivate: [authGuard],
        loadComponent: () => import('./brand/page/brand')
            .then(m => m.BrandComponent)
    },
    {
        path: 'manage/device',
        canActivate: [authGuard],
        loadComponent: () => import('./device/page')
            .then(m => m.DeviceComponent)
    },
    {
        path: '',
        redirectTo: 'products',
        pathMatch: 'full'
    }
];
