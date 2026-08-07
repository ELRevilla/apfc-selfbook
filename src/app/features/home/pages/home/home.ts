import { CommonModule } from '@angular/common';
import { Component, AfterViewInit, ElementRef, Renderer2, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Footer } from '../../../../layouts/main-layout/footer/footer';

export interface TripSelection {
  id: string;
  route: string;
  time: string;
  price: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    Footer
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, AfterViewInit {
  // Simulan natin sa TRUE upang iba-ibang skeleton loading screen sa simula
  isLoading: boolean = true;

  // Search Parameters
  tripType: 'one-way' | 'return' = 'one-way';
  searchAccommodation: boolean = false;
  fromLocation: string = '';
  toLocation: string = '';

  // Dropdown States and Queries
  isFromOpen: boolean = false;
  isToOpen: boolean = false;
  fromSearchQuery: string = '';
  toSearchQuery: string = '';

  // Datepickers States
  outboundDate: Date | null = null;
  returnDate: Date | null = null;
  minOutboundDate: Date = new Date();

  showTravelPopup: boolean = false;

  // --- TRIP SELECTION STATE VARIABLES ---
  isTripModalOpen: boolean = false;
  selectedTrip: TripSelection | null = null;
  tempSelectedTrip: TripSelection | null = null;

  availableTrips: TripSelection[] = [
    { id: 'T101', route: 'Manila to Cebu', time: '08:00 AM', price: '₱1,500' },
    { id: 'T102', route: 'Cebu to Manila', time: '01:00 PM', price: '₱1,500' },
    { id: 'T103', route: 'Batangas to Mindoro', time: '10:30 AM', price: '₱800' }
  ];

  // Mock geographical regions in the Philippines
  regions: string[] = [
    'Metro Manila',
    'Calabarzon (Batangas)',
    'Mimaropa (Mindoro)',
    'Bicol Region',
    'Western Visayas (Iloilo)',
    'Central Visayas (Cebu)',
    'Eastern Visayas',
    'Northern Mindanao'
  ];

  // Primary operational sea routes in the Philippines
  routes: string[] = [
    'Manila - Batangas Port',
    'Batangas - Calapan Mindoro',
    'Cebu - Tagbilaran Bohol',
    'Cebu - Ormoc Leyte',
    'Dumaguete - Siquijor',
    'Iloilo - Bacolod City',
    'Manila - Cebu City',
    'Cebu - Cagayan de Oro'
  ];

  constructor(
    private router: Router,
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit(): void {
    // Pagkatapos ng 2 segundo, dahan-dahang i-disable ang loading status
    setTimeout(() => {
      this.setLoading(false);
    }, 2000);
  }

  ngAfterViewInit(): void {
    if (!this.isLoading) {
      this.initScrollAnimations();
    }
  }

  // Ligtas na paraan upang patakbuhin ang Observer pagkatapos baguhin ang loading state
  setLoading(loading: boolean): void {
    this.isLoading = loading;
    if (!loading) {
      // Naghihintay ng 1 cycle tick upang matiyak na na-render na ng Angular ang #realPageContent sa DOM [3]
      setTimeout(() => {
        this.initScrollAnimations();
      }, 50);
    }
  }

  initScrollAnimations(): void {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.renderer.addClass(entry.target, 'animate-visible');
        } else {
          this.renderer.removeClass(entry.target, 'animate-visible');
        }
      });
    }, observerOptions);

    const animatedElements = this.el.nativeElement.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach((element: HTMLElement) => scrollObserver.observe(element));
  }

  setTripType(type: 'one-way' | 'return') {
    this.tripType = type;
    if (type === 'one-way') {
      this.returnDate = null;
    }
  }

  // Dropdown Controllers
  toggleFromDropdown(event: Event) {
    event.stopPropagation();
    this.isFromOpen = !this.isFromOpen;
    if (this.isFromOpen) {
      this.isToOpen = false;
    }
  }

  toggleToDropdown(event: Event) {
    event.stopPropagation();
    this.isToOpen = !this.isToOpen;
    if (this.isToOpen) {
      this.isFromOpen = false;
    }
  }

  closeDropdowns() {
    this.isFromOpen = false;
    this.isToOpen = false;
  }

  selectFromLocation(region: string) {
    this.fromLocation = region;
    this.isFromOpen = false;
    this.fromSearchQuery = '';
  }

  selectToLocation(route: string) {
    this.toLocation = route;
    this.isToOpen = false;
    this.toSearchQuery = '';
  }

  getFilteredRegions(): string[] {
    if (!this.fromSearchQuery) {
      return this.regions;
    }
    return this.regions.filter(region =>
      region.toLowerCase().includes(this.fromSearchQuery.toLowerCase())
    );
  }

  getFilteredRoutes(): string[] {
    if (!this.toSearchQuery) {
      return this.routes;
    }
    return this.routes.filter(route =>
      route.toLowerCase().includes(this.toSearchQuery.toLowerCase())
    );
  }

  swapLocations() {
    const temp = this.fromLocation;
    this.fromLocation = this.toLocation;
    this.toLocation = temp;
  }

  onOutboundDateChange() {
    if (this.outboundDate && this.returnDate && this.outboundDate > this.returnDate) {
      this.returnDate = null;
    }
  }

  // --- TRIP SELECTION ACTIONS ---
  openTripModal(): void {
    this.isTripModalOpen = true;
    this.tempSelectedTrip = this.selectedTrip; // Retains current selection
  }

  closeTripModal(): void {
    this.isTripModalOpen = false;
    this.tempSelectedTrip = null;
  }

  closeTripModalOnBackdrop(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.closeTripModal();
    }
  }

  selectTrip(trip: TripSelection): void {
    this.tempSelectedTrip = trip;
  }

  confirmTripSelection(): void {
    if (this.tempSelectedTrip) {
      this.selectedTrip = this.tempSelectedTrip;
      this.closeTripModal();
    }
  }
}
