import { Injectable } from '@angular/core';
import{HttpClient}from "@angular/common/http";
import { Observable } from 'rxjs';
import { ResponseApi } from '../Interfaces/response-api';
import { Login } from '../Interfaces/login';
import { User } from '../Interfaces/user';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class UserService {
//http://localhost:5097/swagger/index.html
  //private urlApi:string = "http://localhost:5097/api/Usuario/";
  private urlApi:string = environment.endpoint+"User/";
  constructor(private http:HttpClient) { }

  lista():Observable<ResponseApi>{
    return this.http.get<ResponseApi>(`${this.urlApi}Lista`)
  }
  iniciarSesion(request:Login):Observable<ResponseApi>
  {
    return this.http.post<ResponseApi>(`${this.urlApi}IniciarSesion`,request)
  }
  
  guardar(request:User):Observable<ResponseApi>
  {
    return this.http.post<ResponseApi>(`${this.urlApi}Guardar`,request)
  }
  editar(request:User):Observable<ResponseApi>
  {
    return this.http.put<ResponseApi>(`${this.urlApi}Editar`,request)
  }
  eliminar(id:number):Observable<ResponseApi>
  {
    return this.http.delete<ResponseApi>(`${this.urlApi}Eliminar/${id}`)
  }
}
