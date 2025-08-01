import { Component, input} from '@angular/core';
import {
  FormControl,
  FormGroupDirective,
  NgForm,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import {ErrorStateMatcher} from '@angular/material/core';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { RouterLink } from '@angular/router';
import { ShopComponent } from '../../Pages/shop/shop.component';
import { ResultSearchComponent } from '../../Pages/result-search/result-search.component';
import { ProductoService } from '../../../../Services/producto.service';
import { Producto } from '../../../../Interfaces/producto';

/** Error when invalid control is dirty, touched, or submitted. */
export class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    const isSubmitted = form && form.submitted;
    return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
  }
}

import {map, Subject} from 'rxjs';
import { ProductCardComponent } from '../../Products/product-card/product-card.component';
import {FormGroup} from '@angular/forms';

import {MatListModule} from '@angular/material/list';
interface Shoes {
  value: string;
  name: string;
}
@Component({
  selector: 'app-search',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule,RouterLink,ShopComponent,ResultSearchComponent,ProductCardComponent,MatListModule,ResultSearchComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {

  //product=input.required<Producto>();

 

  form: FormGroup;
  resultadosControl = new FormControl();

//termina
  busquedaFormControl = new FormControl('', [Validators.required]);

  matcher = new MyErrorStateMatcher();

  busqueda:any;

  buscar:string="";

  productos:Producto[]=[];

  productosLista:Producto[]=[];

  filtrados:Producto[]=[];

  constructor(
   private _productoService:ProductoService
  ){

    this.form = new FormGroup({
      clothes: this.resultadosControl,
    });

   this._productoService.lista().subscribe({
     next:(data)=>{
       if(data.status)
       this.productosLista=data.value;
       console.log(this.productosLista);
     },
     error:(e)=>{}
   })
  }
  busquedaFunction(){
    console.log(this.busquedaFormControl.value);
    this.busqueda=this.busquedaFormControl.value;
    this.buscar=this.busqueda;
    this.filtrados=this.productosLista.filter(m=>m.nombre.toLowerCase().includes(this.busqueda.toLowerCase()));
     console.log(this.filtrados);
    
  }
  findMovie(){
    this.filtrados=this.productosLista.filter(m=>m.nombre.toLowerCase().includes(this.busqueda.toLowerCase()));
     console.log(this.filtrados);
  }
  aplicarFiltroTabla(event: Event) {
    console.log(this.busquedaFormControl.value);
    this.busqueda=this.busquedaFormControl.value;
    this.buscar=this.busqueda;
    const filterValue = (event.target as HTMLInputElement).value;
     const result = this.productosLista.filter(d =>d.nombre===filterValue.trim().toLowerCase());
    console.log(result);

    this.filtrados=this.productosLista.filter(m=>m.nombre.toLowerCase().includes(filterValue.toLowerCase()));
    console.log(this.filtrados);
  }
  
  addToCart(product:Producto){
    /*this.cartState.add({
      product,
      quantity:1,
    });*/
    console.log("agregar")
  }
}
