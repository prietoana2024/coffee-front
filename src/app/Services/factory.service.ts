import { Injectable } from '@angular/core';
import{HttpClient}from "@angular/common/http";
import { Observable } from 'rxjs';
import { ResponseApi } from '../Interfaces/response-api';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})                                                                                                           

export class FactoryService {
  private urlApi:string = environment.endpoint+"Factory/";
  
  constructor(private http:HttpClient) { }

  lista():Observable<ResponseApi>{
    return this.http.get<ResponseApi>(`${this.urlApi}Lista`)
  }
}
