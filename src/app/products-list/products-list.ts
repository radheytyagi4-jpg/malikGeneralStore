import { Component } from '@angular/core';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-products-list',
  imports: [],
  templateUrl: './products-list.html',
  styleUrl: './products-list.css',
})
export class ProductsList {
  constructor(public cartService: CartService) {
}

    scrollLeft(row: HTMLElement) {
      row.scrollBy({ left: -300, behavior: 'smooth' });
    }

    scrollRight(row: HTMLElement) {
      row.scrollBy({ left: 300, behavior: 'smooth' });
    }

  productsList = [
    {
      category: "wheat",
      wheat: [
        {
          id: 1, brand: "Ashirwad", item: "Whole Wheat Atta", price: "30$",
          img: "/assets/products/wheat.png"
        },
        {
          id: 2, brand: "Sakti BHog", item: "Chakki Fresh Atta", price: "30$",
          img: "/assets/products/wheat2.png"
        },
        {
          id: 3, brand: "Pillsbury", item: "Chakki Fresh Atta", price: "30$",
          img: "/assets/products/wheat3.png"
        },
        {
          id: 4, brand: "Fortune", item: "Chakki Fresh Atta", price: "30$",
          img: "/assets/products/wheat4.png"
        },
        {
          id: 5, brand: "Patanjali", item: "Whole Wheat Atta", price: "30$",
          img: "/assets/products/wheat5.png"
        },
                {
          id: 6, brand: "Nature Fresh", item: "Shampoorna Atta", price: "30$",
          img: "/assets/products/wheat6.png"
        },
                {
          id: 7, brand: "Annapurna", item: "Whole Wheat Atta", price: "30$",
          img: "/assets/products/wheat7.png"
        },
      ]
    },
    {
      category: "dryFruits",
      dryFruits: [
        {
          id: 8, brand: "Premium", item: "Cashew", price: "15$",
          img: "/assets/products/dryFruits.png"
        },
        {
          id: 9, brand: "Premium", item: "Almonds", price: "15$",
          img: "/assets/products/dryFruits2.png"
        },
        {
          id: 10, brand: "Premium", item: "Pistachious", price: "15$",
          img: "/assets/products/dryFruits3.png"
        },
        {
          id: 11, brand: "Premium", item: "Walnuts", price: "15$",
          img: "/assets/products/dryFruits4.png"
        },
        {
          id: 12, brand: "Premium", item: "Raisins", price: "15$",
          img: "/assets/products/dryFruits5.png"
        },
                {
          id: 13, brand: "Farmley", item: "Anjiir", price: "15$",
          img: "/assets/products/dryFruits6.png"
        },
                {
          id: 14, brand: "Farmley", item: "Makhane", price: "15$",
          img: "/assets/products/dryFruits7.png"
        },
      ]
    },
    {
      category: "pulses",
      pulses: [
        {
          id: 15, brand: "Premium", item: "Toor Dal", price: "15$",
          img: "/assets/products/pulses.png"
        },
        {
          id: 16, brand: "Premium", item: "Moong Dal", price: "15$",
          img: "/assets/products/pulses2.png"
        },
        {
          id: 17, brand: "Premium", item: "Masoor Dal", price: "15$",
          img: "/assets/products/pulses3.png"
        },
        {
          id: 18, brand: "Premium", item: "Urad Dal", price: "15$",
          img: "/assets/products/pulses4.png"
        },
        {
          id: 19, brand: "Premium", item: "Chana Dal", price: "15$",
          img: "/assets/products/pulses5.png"
        },
                {
          id: 20, brand: "Premium", item: "Kala Chana ", price: "15$",
          img: "/assets/products/pulses6.png"
        },
                {
          id: 21, brand: "Premium", item: " Kabooli Chana", price: "15$",
          img: "/assets/products/pulses7.png"
        },
      ]
    }
  ]
}