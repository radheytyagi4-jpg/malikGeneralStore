import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cartt {
  constructor(public cartService: CartService) {}

  getSubtotal(item: any) {
    return parseFloat(item.price) * item.quantity;
  }
}