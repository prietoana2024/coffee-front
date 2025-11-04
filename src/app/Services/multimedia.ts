import { Injectable } from '@angular/core';
import{HttpClient}from "@angular/common/http";
import { Observable } from 'rxjs';
import { ResponseApi } from '../Interfaces/response-api';
import { environment } from '../../environments/environment';
import { MultimediaImg } from '../Interfaces/multimedia';

@Injectable({
  providedIn: 'root'
})
export class MultimediaService {

  private urlApi:string = environment.endpoint+"Multimedia/";
  
  constructor(private http:HttpClient) { }

  lista():Observable<ResponseApi>{
    return this.http.get<ResponseApi>(`${this.urlApi}Lista`)
  }
  guardar(request:MultimediaImg):Observable<ResponseApi>
    {
      return this.http.post<ResponseApi>(`${this.urlApi}Guardar`,request)
    }
    editar(request:MultimediaImg):Observable<ResponseApi>
    {
      return this.http.put<ResponseApi>(`${this.urlApi}Editar`,request)
    }
}
