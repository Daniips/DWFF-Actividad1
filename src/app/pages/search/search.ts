import { Component } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../core/book.service';
import { ProductService, Product } from '../../core/product.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search.html',
  styleUrls: ['./search.css']
})
export class Search {
  categories = [
    { value: 'all', label: 'Todos' },
    { value: 'coffee', label: 'Cafés' },
    { value: 'pastry', label: 'Repostería' },
    { value: 'snack', label: 'Snacks' },
    { value: 'special', label: 'Especiales' }
  ];
  
  searchTerm = '';
  selectedCategory = 'all';
  filtered: Product[] = [];

  constructor(
    private productService: ProductService,
    private bookService: BookService
  ) {
    this.filtered = this.productService.getProducts();
  }

  apply() {
    const term = this.searchTerm.toLowerCase();
    let products = this.productService.getProductsByCategory(this.selectedCategory);
    
    if (term) {
      products = products.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term)
      );
    }
    
    this.filtered = products;
  }

  addToCart(product: Product) {
    const bookItem = {
      id: 100000 + product.id,
      title: product.name,
      author: product.category,
      year: 2024,
      category: product.category,
      price: product.price,
      cover: product.image,
      rating: 5,
      stock: product.available ? 10 : 0,
      description: product.description
    };
    this.bookService.addToCart(bookItem);
  }
}

