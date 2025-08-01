import { Component,inject, input } from '@angular/core';
import { ProductoService } from '../../../../Services/producto.service';
import { Producto } from '../../../../Interfaces/producto';


import {ChangeDetectionStrategy} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';

import {MatPaginatorModule} from '@angular/material/paginator';
import { SearchComponent } from '../../Search/search/search.component';
import { ResultSearchComponent } from '../result-search/result-search.component';
@Component({
  selector: 'app-shop',
  standalone: true,
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css',
  imports: [MatCardModule, MatButtonModule,MatPaginatorModule,SearchComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers:[SearchComponent]
})
export class ShopComponent {

  //subCategoria=inject(Sidebar1Component).subCategoria;
  /*product=input.required<number>();
  eventMio(){
    console.log(this.product);
  }*/
;

  length:number=0;
  pageSize=6;
  pageSizeOptions=[2, 5, 10, 20];
  
  p:number=1;
  itemsPerPage:number=5;
  totalProductos:any;
/**VARIABLES PARA PAGINACION */
  productos:Producto[]=[];


  filtrar:string="";
  constructor(
    private _productoService:ProductoService
  )
  {

    const jkjk=inject(SearchComponent);

    this._productoService.lista().subscribe({
      next:(data)=>{
        if(data.status)
        this.productos=data.value;
        this.length=data.value.length;

      },
      error:(e)=>{}
    })

    this.filtrar=jkjk.busqueda;
    console.log(this.filtrar);

   /* this.busqueda=inject(SearchComponent);

   if(this.busqueda.busqueda!=null){
    this.filtrar=this.busqueda.busqueda;
    console.log(this.filtrar);
    console.log(this.busqueda);

   }*/
  }


  
}
