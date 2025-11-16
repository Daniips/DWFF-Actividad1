import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  category: 'coffee' | 'pastry' | 'snack' | 'special';
  price: number;
  image: string;
  description: string;
  ingredients?: string[];
  available: boolean;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Café Espresso',
      category: 'coffee',
      price: 2.50,
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=300&fit=crop',
      description: 'Espresso italiano intenso y aromático.',
      ingredients: ['Café 100% Arábica', 'Agua purificada'],
      available: true
    },
    {
      id: 2,
      name: 'Cappuccino',
      category: 'coffee',
      price: 3.50,
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop',
      description: 'Cremoso cappuccino con espuma de leche perfectamente texturizada.',
      ingredients: ['Espresso', 'Leche entera', 'Espuma de leche'],
      available: true
    },
    {
      id: 3,
      name: 'Latte Macchiato',
      category: 'coffee',
      price: 3.80,
      image: 'https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=400&h=300&fit=crop',
      description: 'Suave latte con capas de espresso, leche vaporizada y espuma.',
      ingredients: ['Espresso', 'Leche vaporizada', 'Espuma'],
      available: true
    },
    {
      id: 4,
      name: 'Croissant de Mantequilla',
      category: 'pastry',
      price: 2.20,
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop',
      description: 'Croissant artesanal recién horneado, crujiente por fuera y tierno por dentro.',
      ingredients: ['Harina', 'Mantequilla francesa', 'Levadura', 'Sal'],
      available: true
    },
    {
      id: 5,
      name: 'Tarta del día',
      category: 'pastry',
      price: 4.50,
      image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400&h=300&fit=crop',
      description: 'Deliciosa tarta artesanal, cambia según el día.',
      ingredients: [],
      available: true
    },
    {
      id: 6,
      name: 'Brownie de Chocolate',
      category: 'pastry',
      price: 3.80,
      image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=400&h=300&fit=crop',
      description: 'Brownie de chocolate con trozos de nueces.',
      ingredients: ['Chocolate', 'Nueces', 'Harina', 'Huevos'],
      available: true
    },
    {
      id: 7,
      name: 'Sandwich Nexus',
      category: 'snack',
      price: 5.50,
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop',
      description: 'Triple sandwich con pollo, bacon, lechuga, tomate y mayonesa.',
      ingredients: ['Pollo', 'Bacon', 'Lechuga', 'Tomate', 'Pan', 'Mayonesa'],
      available: true
    },
    {
      id: 8,
      name: 'Ensalada César',
      category: 'snack',
      price: 6.20,
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop',
      description: 'Ensalada César clásica con pollo a la parrilla, parmesano y croutons.',
      ingredients: ['Lechuga romana', 'Pollo', 'Parmesano', 'Salsa César'],
      available: true
    },
    {
      id: 9,
      name: 'Matcha Latte',
      category: 'special',
      price: 4.20,
      image: 'https://images.unsplash.com/photo-1536013690686-2f664d82e9eb?w=400&h=300&fit=crop',
      description: 'Latte de té verde matcha japonés con leche vaporizada.',
      ingredients: ['Matcha premium', 'Leche', 'Miel opcional'],
      available: true
    },
    {
      id: 10,
      name: 'Chai Latte',
      category: 'special',
      price: 3.90,
      image: 'https://images.unsplash.com/photo-1578899952107-9d0d6b8fb3c7?w=400&h=300&fit=crop',
      description: 'Bebida especiada con té chai y leche vaporizada.',
      ingredients: ['Té chai', 'Leche', 'Especias', 'Canela'],
      available: true
    },
    {
      id: 11,
      name: 'Muffin de Arándanos',
      category: 'pastry',
      price: 2.80,
      image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&h=300&fit=crop',
      description: 'Muffin casero repleto de arándanos frescos.',
      ingredients: ['Arándanos', 'Harina', 'Azúcar', 'Huevos'],
      available: true
    },
    {
      id: 12,
      name: 'Wrap Vegetariano',
      category: 'snack',
      price: 5.80,
      image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop',
      description: 'Wrap integral con vegetales asados, hummus y queso feta.',
      ingredients: ['Tortilla integral', 'Vegetales', 'Hummus', 'Feta'],
      available: true
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getProductsByCategory(category: string): Product[] {
    if (category === 'all') {
      return this.products;
    }
    return this.products.filter(p => p.category === category);
  }
}
