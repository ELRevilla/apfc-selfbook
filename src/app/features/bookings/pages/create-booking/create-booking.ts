import { Component } from '@angular/core';
import { PassengerForm } from '../../components/passenger-form/passenger-form';
import { BookingSummary } from '../../components/booking-summary/booking-summary';
import { Booking } from '../../../../models/booking.model';
import { Schedule } from '../../../../models/schedule.model';

@Component({
  selector: 'app-create-booking',
  standalone:true,
  imports: [PassengerForm, BookingSummary],
  templateUrl: './create-booking.html',
  styleUrl: './create-booking.scss',
})
export class CreateBooking {booking!:Booking;



constructor(){


const navigation =
history.state;



const schedule:
Schedule =
navigation.schedule;



this.booking={

schedule:schedule,

passengers:[],

status:'pending',

total:schedule.fare

};


}



addPassenger(passenger:any){


this.booking.passengers.push(
passenger
);


}
confirmBooking(){


console.log(
'Booking submitted',
this.booking
);


}



}
