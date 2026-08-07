import { ScheduleCard } from './../../components/schedule-card/schedule-card';
import { Component, OnInit } from '@angular/core';
import { Schedule } from '../../../../models/schedule.model';
import { ScheduleService } from '../../services/schedule';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Footer } from "../../../../layouts/main-layout/footer/footer";

@Component({
  selector: 'app-schedule-list',
  standalone: true,
  imports: [CommonModule, ScheduleCard, Footer],
  templateUrl: './schedule-list.html',
  styleUrl: './schedule-list.scss',
})
export class ScheduleList implements OnInit {
  // Separated lists to tailor One-way vs Round-trip layouts
  outboundSchedules: Schedule[] = [];
  returnSchedules: Schedule[] = [];
  searchParams: any = {};

  constructor(
    private scheduleService: ScheduleService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Capture search query parameters from the URL
    this.route.queryParams.subscribe(params => {
      this.searchParams = params;

      // Load and filter schedules whenever the search criteria changes
      this.loadSchedules();
    });
  }

  loadSchedules() {
    console.log('Active search query:', this.searchParams);

    // 1. All Mock Voyage Data
    const allMockSchedules: Schedule[] = [
      // Outbound Option 1
      {
        id: 1,
        ferry: { id: 101, name: 'MV Ocean Star', capacity: 500 },
        route: {
          id: 1,
          origin: this.searchParams.fromLocation || 'Cebu',
          destination: this.searchParams.toLocation || 'Ormoc'
        }, // Removed departure/arrival properties to comply with FerryRoute
        departureTime: '08:00 AM',
        arrivalTime: '12:00 PM',
        fare: 850,
        availableSeats: 120
      },
      // Outbound Option 2
      {
        id: 2,
        ferry: { id: 102, name: 'SuperCat Fastcraft', capacity: 320 },
        route: {
          id: 1,
          origin: this.searchParams.fromLocation || 'Cebu',
          destination: this.searchParams.toLocation || 'Ormoc'
        },
        departureTime: '01:30 PM',
        arrivalTime: '05:30 PM',
        fare: 950,
        availableSeats: 45
      },
      // Outbound Option 3
      {
        id: 3,
        ferry: { id: 103, name: 'OceanJet Premium', capacity: 250 },
        route: {
          id: 1,
          origin: this.searchParams.fromLocation || 'Cebu',
          destination: this.searchParams.toLocation || 'Ormoc'
        },
        departureTime: '06:00 PM',
        arrivalTime: '10:00 PM',
        fare: 1100,
        availableSeats: 12
      },
      // Return Option 1
      {
        id: 101,
        ferry: { id: 101, name: 'MV Ocean Star', capacity: 500 },
        route: {
          id: 2,
          origin: this.searchParams.toLocation || 'Ormoc',
          destination: this.searchParams.fromLocation || 'Cebu'
        },
        departureTime: '02:00 PM',
        arrivalTime: '06:00 PM',
        fare: 850,
        availableSeats: 98
      },
      // Return Option 2
      {
        id: 102,
        ferry: { id: 102, name: 'SuperCat Fastcraft', capacity: 320 },
        route: {
          id: 2,
          origin: this.searchParams.toLocation || 'Ormoc',
          destination: this.searchParams.fromLocation || 'Cebu'
        },
        departureTime: '07:30 PM',
        arrivalTime: '11:30 PM',
        fare: 950,
        availableSeats: 18
      }
    ];

    // 2. Filter logic: Show only outbound if One-Way. Show both collections if Round-Trip.
    this.outboundSchedules = allMockSchedules.filter(s => s.id < 100);

    if (this.searchParams.tripType === 'return') {
      this.returnSchedules = allMockSchedules.filter(s => s.id >= 100);
    } else {
      this.returnSchedules = [];
    }
  }
}
