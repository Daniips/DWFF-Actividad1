import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './landing.html',
  styleUrls: ['./landing.css']
})
export class Landing {
  promoActiva = true;
  mensajePromo = '¡Envío gratis a partir de 30 € este mes!';
  newsletterEmail = '';
  features = [
    { title:'Novedades', desc:'Últimos títulos', img:'https://picsum.photos/seed/new/600/300' },
    { title:'Top ventas', desc:'Lo más leído', img:'https://picsum.photos/seed/top/600/300' },
    { title:'Recomendados', desc:'Selección del equipo', img:'https://picsum.photos/seed/pick/600/300' },
  ];

  suscribir() {
    alert(`¡Gracias! Te hemos suscrito con: ${this.newsletterEmail}`);
    this.newsletterEmail = '';
  }
}
