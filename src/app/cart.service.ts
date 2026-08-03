import { Injectable, signal } from '@angular/core';

export interface CartItem {
  id: number;
  brand: string;
  item: string;
  price: string;
  img: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cartItems = signal<CartItem[]>([]);

  addToCart(product: { id: number; brand: string; item: string; price: string; img: string }) {
    const items = this.cartItems();
    const existing = items.find(i => i.id === product.id);

    if (existing) {
      existing.quantity += 1;
      this.cartItems.set([...items]);
    } else {
      this.cartItems.set([...items, { ...product, quantity: 1 }]);
    }
  }

  removeFromCart(id: number) {
    this.cartItems.set(this.cartItems().filter(i => i.id !== id));
  }

  getTotalCount() {
    return this.cartItems().reduce((sum, item) => sum + item.quantity, 0);
  }

  getTotalPrice() {
    return this.cartItems().reduce((sum, item) => sum + parseFloat(item.price) * item.quantity, 0);
  }
}