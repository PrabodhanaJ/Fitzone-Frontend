import { Component, OnInit, OnDestroy } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-temp-component',
  imports: [],
  templateUrl: './temp-component.html',
  styleUrl: './temp-component.css',
  animations: [
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(20px)' }),
        animate('500ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ]),
      transition(':leave', [
        animate('500ms ease-out', style({ opacity: 0, transform: 'translateX(-20px)' }))
      ])
    ])
  ]
})
export class TempComponent  implements OnInit, OnDestroy {
  shows = [
    {
      id: 1,
      title: 'Severance',
      description: 'A workplace thriller that will make you question your work-life balance.',
      image: 'assets/images/featured/image1.jpg',
      logo: 'assets/images/featured/logo-black.png'
    },
    {
      id: 2,
      title: 'Ted Lasso',
      description: 'The heartwarming story of an American football coach in English soccer.',
      image: 'assets/images/featured/image2.jpg',
      logo: 'assets/images/featured/logo-black.png'
    },
    {
      id: 3,
      title: 'For All Mankind',
      description: 'An alternate history of the space race that never ended.',
      image: 'assets/images/featured/image3.jpg',
      logo: 'assets/images/featured/logo-black.png'
    },
    {
      id: 4,
      title: 'The Morning Show',
      description: 'A drama that pulls back the curtain on early morning television.',
      image: 'assets/images/featured/image4.jpg',
      logo: 'assets/images/featured/logo-black.png'
    }
  ];

  currentIndex = 0;
  private autoSlideSubscription!: Subscription;

  ngOnInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    if (this.autoSlideSubscription) {
      this.autoSlideSubscription.unsubscribe();
    }
  }

  startAutoSlide(): void {
    this.autoSlideSubscription = interval(5000).subscribe(() => {
      this.next();
    });
  }

  next(): void {
    this.currentIndex = (this.currentIndex + 1) % this.shows.length;
  }

  prev(): void {
    this.currentIndex = (this.currentIndex - 1 + this.shows.length) % this.shows.length;
  }

  goTo(index: number): void {
    this.currentIndex = index;
    // Reset autoslide timer when manually navigating
    if (this.autoSlideSubscription) {
      this.autoSlideSubscription.unsubscribe();
    }
    this.startAutoSlide();
  }
}