import {Component, signal} from '@angular/core';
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


//expansion panel 

import {ChangeDetectionStrategy, viewChild} from '@angular/core';
//import {MatButtonModule} from '@angular/material/button';
import {provideNativeDateAdapter} from '@angular/material/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatAccordion, MatExpansionModule} from '@angular/material/expansion';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatInputModule} from '@angular/material/input';
import { Producto } from '../../../../Interfaces/producto';
import { ProductCardComponent } from '../../Products/product-card/product-card.component';
@Component({
  selector: 'app-menu-categoria',
  standalone: true,
  imports: [MatSidenavModule, MatButtonModule,ShopComponent,MatListModule, FormsModule, ReactiveFormsModule,MatButtonModule,
    MatExpansionModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,MatMenuModule,ProductCardComponent],
  templateUrl: './menu-categoria.component.html',
  styleUrl: './menu-categoria.component.css',
  providers: [provideNativeDateAdapter()],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MenuCategoriaComponent {
  step = signal(0);

  setStep(index: number) {
    this.step.set(index);
  }

  nextStep() {
    this.step.update(i => i + 1);
  }

  prevStep() {
    this.step.update(i => i - 1);
  }


  accordion = viewChild.required(MatAccordion);
  //TERMINA EXPANSION PANEL
  showFiller = false;
  
  length:number=0;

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
  constructor(
    private _categoriaService:CategoriaService,
    private _subCategoriaService:SubCategoriaService
  )
  {

 this.formCategory = new FormGroup({
      items: this.categoryControl,
    });

    this._categoriaService.lista().subscribe({
      next:(data)=>{
        if(data.status)
        this.categorias=data.value;
        this.length=data.value.length;
        console.log(this.categorias);

      },
      error:(e)=>{}
    })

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

  let subCategoriasFiltrado=this.subCategoriasdata.filter(p=>p.idCategoria==id);
  console.log(subCategoriasFiltrado);

  //this.subCategorias=this.subCategoriasFilter;

  //this.subCategorias.shift();
  //console.log(this.subCategorias);
  this.subCategorias=[];
  console.log(this.subCategorias);
  this.subCategorias=subCategoriasFiltrado;
  console.log(this.subCategorias);


  }

  seleccionado(id:number){
    console.log(id);
    const products=this.productosData.filter(p=>p.idSubCategoria==id);
        //this.length=data.value.length;
      this.productos=products;
     console.log(this.productos);
    
    }
}
