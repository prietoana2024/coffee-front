import { Component } from "@angular/core";
//paginacion
import {MatPaginatorModule} from '@angular/material/paginator';
import { HomeComponent } from "./Pages/home/home.component";

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [MatPaginatorModule,HomeComponent],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {

}
