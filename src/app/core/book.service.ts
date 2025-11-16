import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { Book } from './models/book.model';

interface CartItem { book: Book; qty: number; }

@Injectable({ providedIn: 'root' })
export class BookService {
  private books: Book[] = [
    { id: 1, title: 'Cien años de soledad', author: 'Gabriel García Márquez', year: 1967, category: 'Fiction', price: 22.0,
      cover: 'https://picsum.photos/seed/cien/300/400', rating: 4.7, stock: 7,
      description: 'Obra maestra del realismo mágico.',
    },
    { id:2, title:'El Quijote', author:'Miguel de Cervantes', year:1605, category:'Fiction', price:14.5,
      cover:'https://picsum.photos/seed/quijote/300/400', rating:4.8, stock:3,
      description:'Clásico de la literatura española.'
    },
    { id:3, title:'1984', author:'George Orwell', year:1949, category:'Fiction', price:19.0,
      cover:'https://picsum.photos/seed/1984/300/400', rating:4.6, stock:5,
      description:'Novela distópica sobre un régimen totalitario.'
    },
    { id: 4, title: 'El Señor de los Anillos', author: 'J.R.R. Tolkien', year: 1954, category: 'Fiction', price: 35.5,
      cover: 'https://picsum.photos/seed/lotr/300/400', rating: 4.9, stock: 6,
      description: 'Épica de fantasía que sienta las bases del género.'
    },
    { id: 5, title: 'Patrones de Diseño', author: 'Erich Gamma et al.', year: 1994, category: 'Tech', price: 45.0,
      cover: 'https://picsum.photos/seed/patterns/300/400', rating: 4.5, stock: 12,
      description: 'Catálogo de patrones de diseño de software.'
    },
    { id: 6, title: 'Sapiens: De animales a dioses', author: 'Yuval Noah Harari', year: 2011, category: 'Non-fiction', price: 25.9,
      cover: 'https://picsum.photos/seed/sapiens/300/400', rating: 4.6, stock: 10,
      description: 'Breve historia de la humanidad.'
    },
    { id: 7, title: 'El gen egoísta', author: 'Richard Dawkins', year: 1976, category: 'Science', price: 18.0,
      cover: 'https://picsum.photos/seed/dawkins/300/400', rating: 4.5, stock: 4,
      description: 'Explicación de la evolución desde la perspectiva del gen.',
    },
    { id: 8, title: 'El método Lean Startup', author: 'Eric Ries', year: 2011, category: 'Business', price: 32.5,
    cover: 'https://picsum.photos/seed/leanstartup/300/400', rating: 4.6, stock: 9,
    description: 'Método para desarrollar productos y negocios innovadores.'
    },
  { id: 9, title: 'Manual de Entrevistas de Codificación', author: 'Gayle Laakmann McDowell', year: 2015, category: 'Tech', price: 49.9,
    cover: 'https://picsum.photos/seed/ctci/300/400', rating: 4.8, stock: 15,
    description: 'Guía para preparar entrevistas técnicas en empresas de software.'
  },
  ];

  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cartSubject.asObservable();

  getBooks() { return this.books; }
  getBookById(id: number) { return this.books.find(b => b.id === id)!; }

  addToCart(book: Book) {
    const items = [...this.cartSubject.value];
    const i = items.findIndex(x => x.book.id === book.id);
    i >= 0 ? items[i].qty++ : items.push({ book, qty:1 });
    this.cartSubject.next(items);
  }

  removeFromCart(id: number) {
    this.cartSubject.next(this.cartSubject.value.filter(x => x.book.id !== id));
  }

  updateQty(id: number, qty: number) {
    const items = this.cartSubject.value
      .map(x => x.book.id === id ? { ...x, qty } : x)
      .filter(x => x.qty > 0);
    this.cartSubject.next(items);
  }

  clearCart() {
    this.cartSubject.next([]);
  }

  cartCount$ = this.cart$.pipe(map(items => items.reduce((s,i)=>s+i.qty,0)));
  cartTotal$ = this.cart$.pipe(map(items => items.reduce((s,i)=>s+i.qty*i.book.price,0)));
}
