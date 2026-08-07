import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Passenger } from '../../models/passenger.model';

@Component({
  selector: 'app-passenger-form',
  standalone:true,
  imports: [ FormsModule],
  templateUrl: './passenger-form.html',
  styleUrl: './passenger-form.scss',
})
export class PassengerForm {



@Output()
passengerAdded =
new EventEmitter<Passenger>();



passenger:Passenger={

firstName:'',

lastName:'',

age:0,

gender:''

};



submit(){


this.passengerAdded.emit(
this.passenger
);


this.passenger={

firstName:'',

lastName:'',

age:0,

gender:''

};


}
}
