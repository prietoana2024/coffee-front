import {MatMenuModule} from '@angular/material/menu';
import { SearchComponent } from '../../Search/search/search.component';
import {MatButtonModule} from '@angular/material/button';
import {MatDialogModule} from '@angular/material/dialog';
import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import { LoginComponent } from '../../../login/login.component';
import { ModalLoginComponent } from '../../Modales/modal-login/modal-login.component';
import {
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
import { ModalRegistrationComponent } from '../../Modales/modal-registration/modal-registration.component';
import { UsuarioService } from '../../../../Services/usuario.service';
import { Usuario } from '../../../../Interfaces/usuario';
import { MenuCategoriaComponent } from '../../Menu/menu-categoria/menu-categoria.component';

import {MatIconModule} from '@angular/material/icon';
import { ModalMenuComponent } from '../../Modales/modal-menu/modal-menu.component';
import { CategoriaService } from '../../../../Services/category.service';
import { Categoria } from '../../../../Interfaces/categoria';
import { SubCategoriaService } from '../../../../Services/sub-categoria.service';
import { SubCategoria } from '../../../../Interfaces/sub-categoria';
import { RouterLink } from '@angular/router';


import { SharedDataService } from '../../../../Services/shared-data.service';
import { Barrio } from '../../../../Interfaces/barrio';
import { SectorService } from '../../../../Services/sector.service';
import { BarrioService } from '../../../../Services/barrio.service';
import { TipoPersona } from '../../../../Interfaces/tipo-persona';
import { TipoPersonaService } from '../../../../Services/tipo-persona.service';

@Component({
  selector: 'app-header-home',
  standalone: true,
  imports: [MatButtonModule, MatMenuModule, MatIconModule,MatButtonModule, MatDialogModule,SearchComponent, MatMenuModule,MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose, MatButtonModule,MenuCategoriaComponent,RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header-home.component.html',
  styleUrl: './header-home.component.css'
})
export class HeaderHomeComponent {

  
  //users=inject(UsuarioService);
  subCategorias:SubCategoria[]=[];
  categorias:Categoria[]=[];
  users:Usuario[]=[];
  barrios:Barrio[]=[];
  sectores:SectorService[]=[];
  tipoPersona:TipoPersona[]=[];

  constructor(
    private _usuarioServicio: UsuarioService,
    private _categoriaService:CategoriaService,
    private _subCategoriaService:SubCategoriaService,
    private sharedDataService: SharedDataService,
    private _barrioService: BarrioService,
    private _sectorService:SectorService,
    private _tipoPersonaService:TipoPersonaService
  ){

    this._tipoPersonaService.lista().subscribe({
      next: (data) => {
        if (data.status) {
          console.log(data.value);
          this.tipoPersona=data.value;
        } else{
          console.log("error")
        }
      }
    });
    
    this._barrioService.lista().subscribe({
      next: (data) => {
        if (data.status) {
          console.log(data.value);
          this.barrios=data.value;
        } else{
          console.log("error")
        }
      }
    });

    this._sectorService.lista().subscribe({
      next: (data) => {
        if (data.status) {
          console.log(data.value);
          this.sectores=data.value;
        } else{
          console.log("error")
        }
      }
    });

    this._usuarioServicio.lista().subscribe({
      next: (data) => {
        if (data.status) {
          console.log(data.value);
          this.users=data.value;
          this.sharedDataService.updateUsers(data.value);
        } else{
          console.log("error")
        }
      }
    });


    this._categoriaService.lista().subscribe({
      next: (data) => {
        if (data.status) {
          console.log(data.value);
          this.categorias=data.value;
        } else{
          console.log("error")
        }
      }
    });

    this._subCategoriaService.lista().subscribe({
      next: (data) => {
        if (data.status) {
          console.log(data.value);
          this.subCategorias=data.value;
        } else{
          console.log("error")
        }
      }
    });
  }

    readonly dialog = inject(MatDialog);
    

    openMenu() {
      this.dialog.open(ModalMenuComponent,{
        disableClose:true,
        width:"800px",
        height:"900px",
        data: {
          categorias:this.categorias,
          subCategorias:this.subCategorias,
        },
      });
    }


    openDialogLogin() {
      this.dialog.open(ModalLoginComponent,{
        disableClose:true,
        width:"800px",
        height:"700px"
      });
    }

    openDialogRegister() {
      this.dialog.open(ModalRegistrationComponent,{
        disableClose:true,
        width:"800px",
        height:"700px"
      });
    }

    openDialogRegister2(): void {
      const modalRef = this.dialog.open(ModalRegistrationComponent, {
        width: '400px',
        data: { 
          barrios: this.barrios,
          sectores:this.sectores,
          tipoPersona:this.tipoPersona
        }
      });
  
      modalRef.afterClosed().subscribe(result => {
        console.log('El modal se cerró', result);
      });
    }
  
}
