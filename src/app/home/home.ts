import { Component } from '@angular/core';
import { HeroSection } from '../hero-section/hero-section';
import { ProductsList } from '../products-list/products-list';
@Component({
  selector: 'app-home',
  imports: [HeroSection,ProductsList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}