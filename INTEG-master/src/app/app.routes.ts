import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing.component';
import { HomeComponent } from './pages/home/home.component'; 
import { ProductsComponent } from './pages/products/products.component'; 
import { CartComponent } from './pages/cart/cart.component'; 
import { HistoryComponent } from './pages/history/history.component'; 
import { AboutComponent } from './pages/about/about.component'; 
import { DevelopersComponent } from './pages/developers/developers.component'; 
import { ContactComponent } from './pages/contact/contact.component'; 

export const appRoutes: Routes = [
  { path: '', component: LandingComponent }, 
  { path: 'home', component: HomeComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'cart', component: CartComponent },
  { path: 'history', component: HistoryComponent }, 
  { path: 'about', component: AboutComponent },
  { path: 'developers', component: DevelopersComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' },           
];
