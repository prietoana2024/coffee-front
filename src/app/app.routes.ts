import { Routes } from '@angular/router';
import { LayoutComponent } from './Components/Layout/layout.component';
import { LoginComponent } from './Components/login/login.component';
import { Page404Component } from './Components/Layout/Pages/page404/page404.component';

export const routes: Routes = [
  {path:'',component:LayoutComponent},
  {path:'login',component:LoginComponent},
  {path:'dashboard',component:LoginComponent},
  {path:'page404',component:Page404Component}
];
