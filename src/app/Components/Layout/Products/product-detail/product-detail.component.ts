import { Component} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductoService } from '../../../../Services/producto.service';
import { Producto } from '../../../../Interfaces/producto';
import { Page404Component } from '../../Pages/page404/page404.component';
import {MatGridListModule} from '@angular/material/grid-list';
/*import { Component,inject,effect,input } from '@angular/core';
import { ProductsDetailStateService } from '../../../../Services/products-detail-state.service';
import { CurrencyPipe } from '@angular/common';
import { CartStateService } from '../../../../Services/cart-state.service';
import { ResultSearchComponent } from '../../Pages/result-search/result-search.component';
*/
@Component({
  selector: 'app-product-detail',
  standalone: true,
  //imports: [CurrencyPipe,ResultSearchComponent],
  imports:[Page404Component,MatGridListModule],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent {


  producto:number=0;

  //productoServicio=inject(ProductoService);


  detalle:any;

  product:Producto[]=[];

  productDetail:Producto[]=[];

  constructor(
    private route:ActivatedRoute,
    private _productoService:ProductoService
  )
  {
    this.route.params.subscribe(params=>this.producto=params['producto']);

    console.log(this.producto);
    this._productoService.lista().subscribe({
      next:(data)=>{
        if(data.status)
        this.product=data.value;
        console.log(this.product);
        this.productDetail= this.product.filter(d =>d.idProducto==this.producto);
        this.detalle=this.productDetail[0];
        console.log(this.detalle);
        
        
      },
      error:(e)=>{}
    })
   /*if(this.producto!=0){
      this._productoService.productDetail(this.producto).subscribe({
        next:(data)=>{
          if(data.status){
          this.product=data.value;
         console.log(this.product);
          }
        },
        error:(e)=>{}
    
      })*/
    }

    //this.route.params.subscribe(params=>console.log(params))
   // this.route.params.subscribe(params=>this.course=params['course'])


/*
  ngOnInit(){

    
    
  }
*/}


  //trigeriamos nuestro servicio state para detail

  /*productDetailState=inject(ProductsDetailStateService).state;

  cartState=inject(CartStateService).state;

  id=input.required<string>();


  constructor(){
    console.log(this.id());
   effect(()=>{
      console.log(this.id());
      this.productDetailState.getById(this.id());

    })
  }

  addToCart(){
    console.log("anadir")
    this.cartState.add({
      product:this.productDetailState.product()!,
      quantity:1,
    })

  }
  */
