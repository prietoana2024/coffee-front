import { Component } from "@angular/core";
//paginacion
import {MatPaginatorModule} from '@angular/material/paginator';
import { HomeComponent } from "./Pages/home/home.component";
import { MultimediaComponent } from "./Pages/multimedia/multimedia.component";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [MatPaginatorModule,MatPaginatorModule,RouterOutlet],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {

   showMultimedia: boolean = false; 

  // 🆕 Método llamado por el Home para iniciar la secuencia Multimedia
  public startMultimediaSequence(): void {
    console.log('🔄 Layout: Iniciando secuencia multimedia');
    this.showMultimedia = true;
  }

  // 🆕 Método llamado por Multimedia al terminar, para volver al Home
  public returnToHomeView(): void {
    console.log('🔄 Layout: Multimedia completado. Volviendo al Home');
    this.showMultimedia = false;
  }

}
