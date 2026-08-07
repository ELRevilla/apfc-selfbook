import { Schedule } from './schedule.model';
import { Passenger } from '../features/bookings/models/passenger.model';


export interface Booking {

id?:number;


reference?:string;


schedule:Schedule;


passengers:Passenger[];


status:
'pending'
|
'confirmed'
|
'cancelled';


total:number;


}
