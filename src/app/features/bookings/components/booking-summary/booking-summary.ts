import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Footer } from '../../../../layouts/main-layout/footer/footer'; // Adjust import path if needed

@Component({
  selector: 'app-booking-summary',
  standalone: true,
  imports: [CommonModule, Footer],
  templateUrl: './booking-summary.html',
  styleUrl: './booking-summary.scss',
})
export class BookingSummary implements OnInit {
  @Input() booking: any; // Allows parent components to pass a booking object

  tripSelection: any = null;

  ngOnInit(): void {
    // 1. Retrieve the saved trip criteria from home.ts
    const savedTrip = sessionStorage.getItem('selectedTrip');
    if (savedTrip) {
      this.tripSelection = JSON.parse(savedTrip);
    }

    // 2. If no active booking is passed from a parent component,
    // dynamically generate mock booking data using the actual home.ts selection
    if (!this.booking) {
      this.generateDynamicBooking();
    }
  }

  generateDynamicBooking() {
    let resolvedOrigin = 'Cebu';
    let resolvedDestination = 'Bohol';

    // 3. Parse the route string (e.g., "Manila - Batangas Port" -> ["Manila", "Batangas Port"])
    if (this.tripSelection && this.tripSelection.toLocation) {
      const routeParts = this.tripSelection.toLocation.split(' - ');
      if (routeParts.length === 2) {
        resolvedOrigin = routeParts[0].trim();
        resolvedDestination = routeParts[1].trim();
      } else {
        resolvedOrigin = this.tripSelection.fromLocation || 'Cebu';
        resolvedDestination = this.tripSelection.toLocation || 'Bohol';
      }
    }

    this.booking = {
      schedule: {
        ferry: {
          name: 'MV Ocean Star'
        },
        route: {
          id: 1,
          origin: resolvedOrigin,       // Dynamically populated from home.ts selection
          destination: resolvedDestination // Dynamically populated from home.ts selection
        },
        departureTime: '08:00 AM',
        arrivalTime: '12:00 PM',
        fare: 850
      },
      passengers: [
        { firstName: 'Juan', lastName: 'Dela Cruz' }
      ],
      total: 850
    };
  }
}
