import { Ferry } from './ferry.model';
import { FerryRoute } from './route.model';


export interface Schedule {

    id:number;

    ferry:Ferry;

    route:FerryRoute;

    departureTime:string;

    arrivalTime:string;

    fare:number;

    availableSeats:number;

}
