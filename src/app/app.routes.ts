import { Routes } from '@angular/router';
import { Landing } from './pages/landing/landing';
import { Search } from './pages/search/search';
import { Cart } from './pages/cart/cart';
import { BookDetails } from './pages/book-details/book-details';

export const routes: Routes = [
  { path: '', component: Landing },
  { path: 'search', component: Search },
  { path: 'book/:id', component: BookDetails },
  { path: 'cart', component: Cart },
  { path: '**', redirectTo: '' }
];
