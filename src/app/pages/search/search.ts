import { Component } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { BookService } from '../../core/book.service';
import { Book } from '../../core/models/book.model';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, NgClass],
  templateUrl: './search.html',
  styleUrls: ['./search.css']
})
export class Search {
  categories = ['Fiction','Non-fiction','Science','Tech','Business'];
  title = ''; author = ''; year?: number; category = '';
  filtered: Book[] = [];

  constructor(private service: BookService) {
    this.filtered = this.service.getBooks();
  }

  apply() {
    const t = this.title.toLowerCase(), a = this.author.toLowerCase();
    this.filtered = this.service.getBooks().filter(b =>
      (!t || b.title.toLowerCase().includes(t)) &&
      (!a || b.author.toLowerCase().includes(a)) &&
      (!this.year || b.year === this.year) &&
      (!this.category || b.category === this.category)
    );
  }

  add(b: Book){ this.service.addToCart(b); }
}
