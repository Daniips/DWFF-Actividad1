import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { BookService } from '../../core/book.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class Cart {
  selectedCafe: 'coworking' | 'counter' | null = null;
  selectedBook: 'online' | 'store' | null = null;

  cartItems$;
  latestItems: any[] = [];
  private cafeCategories = new Set(['coffee','pastry','snack','special']);
  
  constructor(private bookService: BookService, private router: Router) {
    this.cartItems$ = this.bookService.cart$;
    this.cartItems$.subscribe((items: any[]) => this.latestItems = items || []);
  }
  
  isCafe(item: any) { return this.cafeCategories.has(item.book.category); }
  isBook(item: any) { return !this.isCafe(item); }
  getCafeItems(items: any[]) { return (items || []).filter(i => this.isCafe(i)); }
  getBookItems(items: any[]) { return (items || []).filter(i => this.isBook(i)); }
  
  selectCafe(location: 'coworking' | 'counter') { this.selectedCafe = location; }
  selectBook(option: 'online' | 'store') { this.selectedBook = option; }
  
  confirmOrder() {
    const hasCafe = this.latestItems.some(i => this.isCafe(i));
    const hasBooks = this.latestItems.some(i => this.isBook(i));

    if (hasCafe && !this.selectedCafe) {
      alert('Para los productos de cafetería, selecciona Mesa de coworking o Mostrador.');
      return;
    }
    if (hasBooks && !this.selectedBook) {
      alert('Para los libros, elige Envío online o Recogida en tienda.');
      return;
    }

    const parts: string[] = [];
    if (hasCafe && this.selectedCafe) {
      parts.push(
        `Cafetería: ${this.selectedCafe === 'coworking' ? 'entrega en mesa de coworking' : 'recogida en mostrador'}`
      );
    }
    if (hasBooks && this.selectedBook) {
      parts.push(
        `Librería: ${this.selectedBook === 'online' ? 'envío online' : 'recogida en tienda'}`
      );
    }

    alert(`¡Pedido confirmado!\n${parts.join('\n')}\n\n¡Gracias por tu compra!`);
    
    this.bookService.clearCart();
    this.router.navigate(['/']);
  }
  
  getTotal(items: any[]): number {
    return items.reduce((sum, item) => sum + (item.book.price * item.qty), 0);
  }
}
