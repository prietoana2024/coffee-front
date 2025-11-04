/*import { Routes } from '@angular/router';
import { LayoutComponent } from './Components/Layout/layout.component';
import { LoginComponent } from './Components/login/login.component';
import { Page404Component } from './Components/Layout/Pages/page404/page404.component';

export const routes: Routes = [
  {path:'',component:LayoutComponent},
  {path:'login',component:LoginComponent},
  {path:'dashboard',component:LoginComponent},
  {path:'page404',component:Page404Component}
];
*/
import { Routes } from '@angular/router';
import { LayoutComponent } from './Components/Layout/layout.component';
import { LoginComponent } from './Components/login/login.component';
import { Page404Component } from './Components/Layout/Pages/page404/page404.component';
import { HomeComponent } from './Components/Layout/Pages/home/home.component'; // 👈 Asegúrate de importar HomeComponent
import { MultimediaComponent } from './Components/Layout/Pages/multimedia/multimedia.component';
export const routes: Routes = [
  // Ruta principal que usa el Layout. Aquí se definen las vistas internas.
  {
    path: '', 
    component: LayoutComponent,
    children: [
      // Si la ruta es solo '/', carga el HomeComponent
      { path: '', component: HomeComponent }, 
      // Si la ruta es '/multimedia', carga el Multimedia (para la secuencia)
      //{ path: 'multimedia', component: MultimediaComponent }, 
      { path: 'multimedia', component: MultimediaComponent },
      // Puedes añadir otras rutas que se rendericen dentro del Layout
      // { path: 'otra-vista', component: OtraVistaComponent }, 
    ]
  },
  
  // Rutas que no usan el Layout
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', redirectTo: '', pathMatch: 'full' }, // Redirige a la vista principal del Layout
  { path: 'page404', component: Page404Component },
  
  // Ruta Wildcard para el 404
  { path: '**', redirectTo: 'page404' }
];