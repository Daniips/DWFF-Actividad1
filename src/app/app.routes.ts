import { Routes } from '@angular/router';
import { Landing } from './pages/landing/landing';
import { Search } from './pages/search/search';
import { Books } from './pages/books/books';
import { Cart } from './pages/cart/cart';
import { BookDetails } from './pages/book-details/book-details';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Landing },
  { path: 'products', component: Search },
  { path: 'books', component: Books },
  { path: 'book/:id', component: BookDetails },
  { path: 'cart', component: Cart },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' }
];
