import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AboutUs } from './about-us/about-us';
import { Auth } from './auth/auth';
import { Cartt } from './cart/cart';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'aboutUs', component: AboutUs },
  { path: 'signup', component: Auth },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'cart', component: Cartt },
];
