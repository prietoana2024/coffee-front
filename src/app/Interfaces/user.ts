

export interface User {
    id:number,
    name:string,
    document:string,
    rol:number,
    RoleDescription:string,
    Pwd:string
}


export interface LoginRequest {
    correo: string;
    clave: string;
  }

  export interface LoginResponse {
    status: boolean;
    value: User[];
  }