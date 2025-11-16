import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './landing.html',
  styleUrls: ['./landing.css']
})
export class Landing {
  promoActiva = true;
  mensajePromo = '¡Café y lectura: 10% de descuento en combos!';

  bookHighlights = [
    { title: 'Novedades', desc: 'Últimos títulos que acaban de llegar', img: 'https://picsum.photos/seed/books-new/800/400' },
    { title: 'Recomendados', desc: 'Selección curada por el equipo', img: 'https://picsum.photos/seed/books-pick/800/400' }
  ];

  cafeHighlights = [
    { title: 'Cafés de especialidad', desc: 'Origen y tueste de temporada', img: 'https://picsum.photos/seed/coffee/800/400' },
    { title: 'Repostería artesanal', desc: 'Hecha cada mañana', img: 'https://picsum.photos/seed/pastry/800/400' }
  ];
}