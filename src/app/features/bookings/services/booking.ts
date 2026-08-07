import { Injectable } from '@angular/core';
import { ApiService } from '../../../core/services/api';
import { Booking } from '../../../models/booking.model';

Injectable({
  providedIn:'root'
})

export class BookingService {

constructor(
private api:ApiService
){}

createBooking(
booking:Booking
){

return this.api.post<Booking>(
'bookings',
booking
);


}

getBookings(){

return this.api.get<Booking[]>(
'bookings'
);


}



}
