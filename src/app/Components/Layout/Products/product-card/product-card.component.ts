import { Component, input, output } from '@angular/core';
import { Producto } from '../../../../Interfaces/producto';
import { RouterLink } from '@angular/router';
import {ChangeDetectionStrategy} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink,MatCardModule, MatButtonModule,MatDividerModule, MatIconModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardComponent {
  
  product=input.required<Producto>();

  addToCart=output<Producto>();


  add(event:Event){
    event.stopPropagation();
    event.preventDefault();
   this.addToCart.emit(this.product());
  }
}
