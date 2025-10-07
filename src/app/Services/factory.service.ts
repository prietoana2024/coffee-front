import { Injectable } from '@angular/core';
import{HttpClient}from "@angular/common/http";
import { Observable } from 'rxjs';
import { ResponseApi } from '../Interfaces/response-api';
import { environment } from '../../environments/environment';
import { Factory } from '../Interfaces/factory';

@Injectable({
  providedIn: 'root'
})                                                                                                           

export class FactoryService {
  private urlApi:string = environment.endpoint+"Factory/";
  
  constructor(private http:HttpClient) { }

  lista():Observable<ResponseApi>{
    return this.http.get<ResponseApi>(`${this.urlApi}Lista`)
  }
  guardar(request:Factory):Observable<ResponseApi>
    {
      return this.http.post<ResponseApi>(`${this.urlApi}Guardar`,request)
    }
    editar(request:Factory):Observable<ResponseApi>
    {
      return this.http.put<ResponseApi>(`${this.urlApi}Editar`,request)
    }
    eliminar(id:number):Observable<ResponseApi>
    {
      return this.http.delete<ResponseApi>(`${this.urlApi}Eliminar/${id}`)
    }

}
