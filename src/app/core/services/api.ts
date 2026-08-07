import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({

providedIn:'root'

})


export class ApiService {


private apiUrl =
'http://localhost:8000/api';



constructor(
private http:HttpClient
){}



get<T>(url:string){

return this.http.get<T>(
`${this.apiUrl}/${url}`
);

}



post<T>(
url:string,
data:any
){

return this.http.post<T>(
`${this.apiUrl}/${url}`,
data
);

}


}
