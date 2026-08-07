import { Injectable } from '@angular/core';
import { ApiService } from '../../../core/services/api';
import { Schedule } from '../../../models/schedule.model';


@Injectable({
  providedIn:'root'
})


export class ScheduleService {


constructor(
private api:ApiService
){}



getSchedules(){

return this.api.get<Schedule[]>(
'schedules'
);

}


}
