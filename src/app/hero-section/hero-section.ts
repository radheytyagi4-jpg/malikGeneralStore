import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-hero-section',
  imports: [],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection implements OnInit, OnDestroy {
  images = [
    '/assets/slider1.png',
    '/assets/slider2.png',
    '/assets/slider3.png',
    '/assets/slider4.png',
  ];

  currentIndex = 0;
  private intervalId: any;

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
    }, 2000); // change slide every 2 seconds
  }

  ngOnDestroy() {
    clearInterval(this.intervalId); // cleanup when component is destroyed
  }
}