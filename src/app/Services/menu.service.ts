import { Injectable } from '@angular/core';
import{HttpClient}from "@angular/common/http";
import { Observable } from 'rxjs';
import { ResponseApi } from '../Interfaces/response-api';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private urlApi:string = environment.endpoint+"Menu/";
  
  constructor(private http:HttpClient) { }

  lista(id:number):Observable<ResponseApi>{
    return this.http.get<ResponseApi>(`${this.urlApi}?id=${id}`)
  }
}
