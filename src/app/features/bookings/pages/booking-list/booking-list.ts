import { Ferry } from './../../../../models/ferry.model';
import { FerryRoute } from './../../../../models/route.model';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Schedule } from '../../../../models/schedule.model';
import { ScheduleCard } from '../../../schedules/components/schedule-card/schedule-card';
import { Footer } from '../../../../layouts/main-layout/footer/footer';

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [CommonModule, ScheduleCard, Footer],
  templateUrl: './booking-list.html',
  styleUrl: './booking-list.scss',
})
export class BookingList implements OnInit {
  tripSelection: any = null;
  selectedOutboundId: number | null = null;
  selectedReturnId: number | null = null;

  sampleSchedules: Schedule[] = [];
  outboundSchedules: Schedule[] = [];
  returnSchedules: Schedule[] = [];

  constructor(private router: Router) {
    // 1. Capture trip parameters passed via router state from home.ts
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state && navigation.extras.state['tripSelection']) {
      this.tripSelection = navigation.extras.state['tripSelection'];
    } else {
      // Safe fallback if navigated to directly
      this.tripSelection = {
        tripType: 'return',
        fromLocation: 'Central Visayas (Cebu)',
        toLocation: 'Cebu - Tagbilaran Bohol',
        outboundDate: new Date(),
        returnDate: new Date(new Date().setDate(new Date().getDate() + 3))
      };
    }
  }

  ngOnInit(): void {
    // 2. Generate schedules dynamically before filtering
    this.generateDynamicSchedules();
    this.filterSchedules();
  }

  generateDynamicSchedules() {
    // Default placeholders
    let outboundOrigin = 'Cebu';
    let outboundDestination = 'Bohol';

    // 3. Parse the route selection (e.g. "Cebu - Tagbilaran Bohol" -> ["Cebu", "Tagbilaran Bohol"])
    if (this.tripSelection && this.tripSelection.toLocation) {
      const routeParts = this.tripSelection.toLocation.split(' - ');
      if (routeParts.length === 2) {
        outboundOrigin = routeParts[0].trim();
        outboundDestination = routeParts[1].trim();
      } else {
        outboundOrigin = this.tripSelection.fromLocation || 'Cebu';
        outboundDestination = this.tripSelection.toLocation || 'Bohol';
      }
    }

    // 4. Construct sample schedules using parsed route values
    this.sampleSchedules = [
      // Outbound Options
      {
        id: 1,
        ferry: { id: 10, name: 'OceanJet 15', capacity: 150 },
        route: {
          id: 1,
          origin: outboundOrigin,
          destination: outboundDestination
        },
        departureTime: '08:20 AM',
        arrivalTime: '10:20 AM',
        fare: 850,
        availableSeats: 42
      },
      {
        id: 2,
        ferry: { id: 11, name: 'SuperCat M12', capacity: 120 },
        route: {
          id: 1,
          origin: outboundOrigin,
          destination: outboundDestination
        },
        departureTime: '11:40 AM',
        arrivalTime: '01:40 PM',
        fare: 950,
        availableSeats: 8
      },
      {
        id: 3,
        ferry: { id: 12, name: '2GO Maligaya', capacity: 300 },
        route: {
          id: 1,
          origin: outboundOrigin,
          destination: outboundDestination
        },
        departureTime: '03:15 PM',
        arrivalTime: '06:15 PM',
        fare: 700,
        availableSeats: 140
      },
      // Return Options (Swaps origin and destination to reverse the direction)
      {
        id: 101,
        ferry: { id: 10, name: 'OceanJet 18', capacity: 150 },
        route: {
          id: 2,
          origin: outboundDestination,
          destination: outboundOrigin
        },
        departureTime: '01:30 PM',
        arrivalTime: '03:30 PM',
        fare: 850,
        availableSeats: 31
      },
      {
        id: 102,
        ferry: { id: 11, name: 'SuperCat M15', capacity: 120 },
        route: {
          id: 2,
          origin: outboundDestination,
          destination: outboundOrigin
        },
        departureTime: '05:00 PM',
        arrivalTime: '07:00 PM',
        fare: 950,
        availableSeats: 19
      }
    ];
  }

  filterSchedules() {
    this.outboundSchedules = this.sampleSchedules.filter(s => s.id < 100);

    // Only display return schedules if the trip selection is set to return
    if (this.tripSelection && this.tripSelection.tripType === 'return') {
      this.returnSchedules = this.sampleSchedules.filter(s => s.id >= 100);
    } else {
      this.returnSchedules = [];
    }
  }

  selectOutbound(id: number) {
    this.selectedOutboundId = id;
  }

  selectReturn(id: number) {
    this.selectedReturnId = id;
  }
}
