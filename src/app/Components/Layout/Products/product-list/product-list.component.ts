import { Component } from '@angular/core';
import { ProductsStateService } from '../../../../Services/products-state.service';
//import { CartStateService } from '../../../../Services/cart-state.service';
import { inject } from '@angular/core';
import { Producto } from '../../../../Interfaces/producto';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductoService } from '../../../../Services/producto.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
  providers:[ProductsStateService,ProductoService]
})
export class ProductListComponent {

  //INJECTAMOS NUESTRO PRODUCTS ESTATE

  productsState=inject(ProductsStateService);
  //cartState=inject(CartStateService).state;



  changePage(){
    //const page=this.productsState.state.page()+1;
    this.productsState.changePage$.next(1);
  }

  addToCart(product:Producto){
    /*this.cartState.add({
      product,
      quantity:1,
    });*/
    console.log("agregar")
  }
}
