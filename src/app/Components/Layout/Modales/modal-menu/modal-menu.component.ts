import { Component, signal} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatSidenavModule} from '@angular/material/sidenav';
import { ShopComponent } from '../../Pages/shop/shop.component';

import {MatMenuModule} from '@angular/material/menu';
import { Categoria } from '../../../../Interfaces/categoria';
import { CategoriaService } from '../../../../Services/category.service';


import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatListModule} from '@angular/material/list';

import { SubCategoria } from '../../../../Interfaces/sub-categoria';
import { SubCategoriaService } from '../../../../Services/sub-categoria.service';


interface Shoes {
  value: string;
  name: string;
}

//expansion panel 

import {ChangeDetectionStrategy, viewChild} from '@angular/core';
//import {MatButtonModule} from '@angular/material/button';
import {provideNativeDateAdapter} from '@angular/material/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatAccordion, MatExpansionModule} from '@angular/material/expansion';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatInputModule} from '@angular/material/input';
import { ProductoService } from '../../../../Services/producto.service';
import { Producto } from '../../../../Interfaces/producto';
import { ProductCardComponent } from '../../Products/product-card/product-card.component';

import { MatDialogRef,MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Inject} from '@angular/core';


import {
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
@Component({
  selector: 'app-modal-menu',
  standalone: true,
  imports: [MatSidenavModule, 
    MatButtonModule,
    ShopComponent,
    MatListModule, 
    FormsModule,
    ReactiveFormsModule,
     MatButtonModule,
    MatExpansionModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,MatMenuModule,ProductCardComponent,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogTitle],
  templateUrl: './modal-menu.component.html',
  styleUrl: './modal-menu.component.css',
  providers: [provideNativeDateAdapter()],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalMenuComponent {
  step = signal(0);


  categorias:Categoria[]=[];

  subCategorias:SubCategoria[]=[];

  subCategoriasFilter:SubCategoria[]=[];

  subCategoriasdata:SubCategoria[]=[];

  productos:Producto[]=[];
  //
  productosData:Producto[]=[];

  formCategory: FormGroup;

  seleccionadoControl = new FormControl();

  categoryControl = new FormControl();

  categoriaSeleccionado:number=0;

  //dataCategorias:Categoria[]=[];
  constructor(
    private _subCategoriaService:SubCategoriaService,
    @Inject(MAT_DIALOG_DATA) public data: {categorias:Categoria[],subCategorias:SubCategoria[]}
  )
  {
    this.categorias=data.categorias;
    this.subCategorias=data.subCategorias;

 this.formCategory = new FormGroup({
      items: this.categoryControl,
    });
    /*
    this._categoriaService.lista().subscribe({
      next:(data)=>{
        if(data.status)
        this.categorias=data.value;
        console.log(this.categorias);

      },
      error:(e)=>{}
    })
*/
    this._subCategoriaService.lista().subscribe({
      next:(data)=>{
        if(data.status)
        this.subCategoriasdata=data.value;
      },
      error:(e)=>{}

    })

 if(this.categoryControl.value!= 'None'){

      this.subCategoriasFilter.filter(p=>p.idCategoria==this.seleccionadoControl.value);
      console.log(this.subCategoriasFilter);

      const id=this.categoryControl.value;

      this._subCategoriaService.listaSubCategoria(id).subscribe({
        next:(data)=>{
          if(data.status)
          this.subCategoriasFilter=data.value;
          console.log(this.subCategoriasFilter);
          this.subCategorias=this.subCategoriasFilter;
  
        },
        error:(e)=>{}
  
      })
    }
  }

  subCategoria(id:number){
  console.log(id);

  let subCategoriasFiltrado=this.subCategorias.filter(p=>p.idCategoria==id);
  console.log(subCategoriasFiltrado);

  //this.subCategorias=this.subCategoriasFilter;

  //this.subCategorias.shift();
  //console.log(this.subCategorias);
  this.subCategoriasFilter=[];
  console.log(this.subCategoriasFilter);
  this.subCategoriasFilter=subCategoriasFiltrado;
  console.log(this.subCategoriasFilter);


  }

  seleccionado(id:number){
    console.log(id);
    /**VAMOS A IR A SHOP */
     /*const products=this.productosData.filter(p=>p.idSubCategoria==id);
      this.productos=products;
     console.log(this.productos);*/
    
    }

    addToCart(product:Producto){
      /*this.cartState.add({
        product,
        quantity:1,
      });*/
      console.log("agregar")
    }
}
