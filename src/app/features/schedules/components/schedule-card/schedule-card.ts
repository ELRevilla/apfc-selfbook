import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Schedule } from '../../../../models/schedule.model';
import { Footer } from "../../../../layouts/main-layout/footer/footer";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-schedule-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './schedule-card.html',
  styleUrl: './schedule-card.scss',
})
export class ScheduleCard implements OnInit {

  @Input() schedule!: Schedule;
  @Input() isSelected: boolean = false; // Add an input to easily flag active/selected schedules

  // Variable to retain trip selection data passed from the search page
  tripSelection: any = null;

  constructor(private router: Router) {
    // Retrieve trip selection criteria passed from the router state
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.tripSelection = navigation.extras.state['tripSelection'];
    }
  }

  ngOnInit(): void {
    // Fallback: If state is lost on refresh, attempt to retrieve from session storage
    if (!this.tripSelection) {
      const savedTrip = sessionStorage.getItem('selectedTrip');
      if (savedTrip) {
        this.tripSelection = JSON.parse(savedTrip);
      }
    } else {
      // Store it so it persists on refreshes
      sessionStorage.setItem('selectedTrip', JSON.stringify(this.tripSelection));
    }
  }

  bookNow() {
    this.router.navigate(
      ['/create-booking'],
      {
        state: {
          schedule: this.schedule,
          tripSelection: this.tripSelection // Pass selection details forward
        }
      }
    );
  }
}

