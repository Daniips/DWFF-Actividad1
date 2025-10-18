import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BookService } from '../../core/book.service';
import { Book } from '../../core/models/book.model';
import { RouterLink } from '@angular/router';  

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './book-details.html',
  styleUrls: ['./book-details.css']
})
export class BookDetails implements OnInit {
  book?: Book;
  qty = 1;

  constructor(private route: ActivatedRoute, private service: BookService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.book = this.service.getBookById(id);
  }

  addMany(b: Book) {
    const n = Math.max(1, Math.floor(this.qty || 1));
    for (let i = 0; i < n; i++) this.service.addToCart(b);
  }
}
