import { Injectable } from '@angular/core';
import { RolService } from '../Services/rol.service';
import { FormBuilder,FormGroup,Validators } from '@angular/forms';
import { Sesion } from '../Interfaces/sesion';
import { UserService } from '../Services/user.service';
import { User } from '../Interfaces/user';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Rol } from '../Interfaces/rol';


@Injectable({
  providedIn: 'root'
})
export class UtilidadService {

  listaRoles:Rol[]=[];
  datosUsuario:User[]=[];
  usuarioEncontrado:any;

  formularioUsuario:FormGroup;

  constructor( 
    private _snackBar:MatSnackBar,
    private _usuarioServicio:UserService,
    private _rolServicio:RolService,
    private fb:FormBuilder
  ) 
  {
    
    this._rolServicio.lista().subscribe({
      next:(data)=>{
        if(data.status)
        this.listaRoles=data.value;
      },
      error:(e)=>{}
    })

    
    this._usuarioServicio.lista().subscribe({
      next:(data)=>{
        if(data.status)
        this.datosUsuario=data.value
      },
      error:(e)=>{}
    })

    
    this.formularioUsuario=this.fb.group({

      id:[,Validators.required],
      name:['',Validators.required],
      document:['',Validators.required],
      rol:['',Validators.required],
      Pwd:['',Validators.required]
    })
   }
/**
 * 
    idUsuario:number,
    nombre:string,
    apellido:string,
    tipoIdentificacion:string,
    identificacion:string,
    celular:string,
    correo:string,
    whatsapp:string,
    idRol:number,
    rolDescripcion:string,
    clave:string,
    idTipoPersona:number,
    tipoPersonaDescripcion:string,
    nombreOrganizacion:string,
    razonSocial:string,
    nit:string,
    rut:string,
    esActivo:number,
    idCuenta:number,
    cuentaDescripcion: string,
    domiciliosDTO: Domicilio[]
 */
   
  mostrarAlerta(mensaje:string,tipo:string){
    this._snackBar.open(mensaje,tipo,{
    horizontalPosition:"end",
    verticalPosition:"top",
    duration:3000
    })
  }
  guardarSesionUsuario(UsuarioSesion:Sesion){
    localStorage.setItem("usuario",JSON.stringify(UsuarioSesion));
/*
  this._usuarioServicio.editarActivo(UsuarioSesion.idUsuario).subscribe({
    next:(data)=>{
      if(data.status){
        console.log("EXITO");
      }else
      console.log("FALLIDO");
    },
    error:(e)=>{}
  })*/
  }

  obtenerSesionUsuario(){
    const dataCadena=localStorage.getItem("usuario");
    const usuario=JSON.parse(dataCadena!);
    return usuario;
  }

  eliminarSesionUsuario(){
    localStorage.removeItem("usuario");
  }
}
