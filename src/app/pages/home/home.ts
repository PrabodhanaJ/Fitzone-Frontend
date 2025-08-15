// home-hero.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { animate, keyframes, state, style, transition, trigger } from '@angular/animations';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-home-hero',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
  animations: [
    trigger('fadeIn', [
      state('void', style({ opacity: 0 })),
      transition(':enter', [
        animate('1s ease-in', style({ opacity: 1 }))
      ])
    ]),
    trigger('slideInFromRight', [
      state('void', style({ transform: 'translateX(100%)' })),
      transition(':enter', [
        animate('0.8s ease-out', style({ transform: 'translateX(0)' }))
      ])
    ]),
    trigger('slideInFromBottom', [
      state('void', style({ transform: 'translateY(100%)' })),
      transition(':enter', [
        animate('0.6s ease-out', style({ transform: 'translateY(0)' }))
      ])
    ]),
    // Add this to your animations array in the @Component decorator
    trigger('slideAnimation', [
      transition('void => *', [
        style({ opacity: 0, transform: 'translateX(100%)' }),
        animate('0.5s ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ]),
      transition('* => void', [
        animate('0.5s ease-out', style({ opacity: 0, transform: 'translateX(-100%)' }))
      ])
    ]),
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

export class Home implements OnInit {
  classes = [
    {
      name: 'HIIT Training',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      time: '6:00 AM'
    },
    {
      name: 'Yoga Flow',
      image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      time: '7:30 AM'
    },
    {
      name: 'Boxing',
      image: 'https://images.unsplash.com/photo-1517438322307-e67111335449?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1472&q=80',
      time: '12:00 PM'
    },
    {
      name: 'Strength Training',
      image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1631&q=80',
      time: '5:30 PM'
    }
  ];

  testimonials = [
    {
      quote: "FitZone transformed my fitness journey. The trainers are amazing!",
      author: "Sarah J."
    },
    {
      quote: "Best gym in town with state-of-the-art equipment and friendly staff.",
      author: "Mike T."
    },
    {
      quote: "The variety of classes keeps me motivated to come back every day.",
      author: "Lisa M."
    }
  ];

  currentTestimonialIndex = 0;

  ngOnInit() {
    this.rotateTestimonials();
     this.startAutoSlide();
  }

  rotateTestimonials() {
    setInterval(() => {
      this.currentTestimonialIndex =
        (this.currentTestimonialIndex + 1) % this.testimonials.length;
    }, 5000);
  }


  // GALLERY
  // Add this to your component class (before or after the testimonials array)
  galleryImages = [
    { path: 'assets/images/gallery/gym1.jpg', alt: 'Gym facility' },
    { path: 'assets/images/gallery/gym2.jpg', alt: 'Weight training area' },
    { path: 'assets/images/gallery/gym3.jpg', alt: 'Cardio zone' },
    { path: 'assets/images/gallery/gym4.jpg', alt: 'Group class' }
  ];

  currentImageIndex = 0;

  // Add these methods to your component class
  nextImage() {
    this.currentImageIndex = (this.currentImageIndex + 1) % this.galleryImages.length;
  }

  prevImage() {
    this.currentImageIndex = (this.currentImageIndex - 1 + this.galleryImages.length) % this.galleryImages.length;
  }


// Add this to your component class
aboutFeatures = [
  {
    title: "UNIQUE CLASSES",
    description: "Innovative workouts you won't find anywhere else",
    icon: "fitness_center"
  },
  {
    title: "TOP EQUIPMENT",
    description: "State-of-the-art machines and free weights",
    icon: "settings"
  },
  {
    title: "EXPERT TRAINERS",
    description: "Certified professionals to guide your journey",
    icon: "people"
  },
  {
    title: "24/7 ACCESS",
    description: "Work out whenever it suits your schedule",
    icon: "schedule"
  }
];

aboutImages = [
  { path: 'assets/images/about/gym-interior1.jpg', alt: 'Gym interior' },
  { path: 'assets/images/about/gym-interior2.jpg', alt: 'Training area' },
  { path: 'assets/images/about/gym-interior3.jpg', alt: 'Locker room' },
  { path: 'assets/images/about/gym-interior4.jpg', alt: 'Group exercise' }
];






/******************************************************************************************************************* */


 shows = [
    {
      id: 1,
      title: 'Power',
      description: 'Combine strength and speed with our power blocks. From rowing sprints to treadmill All Outs, these explosive exercises improve agility, performance, and reaction time.',
      image: 'assets/images/featured/image1.jpg',
      logo: 'assets/images/featured/logo-black.png'
    },
    {
      id: 2,
      title: 'Endurance',
      description: 'Boost your energy and improve heart health with FITZONE endurance blocks. These workouts deliver results by featuring variable-intensity intervals on treadmills, rowers, and the floor..',
      image: 'assets/images/featured/image2.jpg',
      logo: 'assets/images/featured/logo-black.png'
    },
    {
      id: 3,
      title: 'Strength',
      description: 'Build lean muscle, improve joint health, and boost metabolism with our functional strength exercises. Using equipment like dumbbells and TRX straps, FITZONE workouts are perfect for all fitness levels.',
      image: 'assets/images/featured/image3.jpg',
      logo: 'assets/images/featured/logo-black.png'
    },
    {
      id: 4,
      title: 'Backed by science',
      description: 'FITZONE is a dynamic blend of strength and cardio training scientifically designed to give you the most efficient and energizing 1-hour total body workout',
      image: 'assets/images/featured/image4.jpg',
      logo: 'assets/images/featured/logo-black.png'
    }
  ];

  currentIndex = 0;
  private autoSlideSubscription!: Subscription;

  // ngOnInit(): void {
  //   this.startAutoSlide();
  // }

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