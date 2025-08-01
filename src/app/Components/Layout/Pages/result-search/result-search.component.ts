import { Component, input, output } from '@angular/core';
import { Producto } from '../../../../Interfaces/producto';
import { RouterLink } from '@angular/router';
import {ChangeDetectionStrategy} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import { FormControl } from '@angular/forms';


import {
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import {ErrorStateMatcher} from '@angular/material/core';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
@Component({
  selector: 'app-result-search',
  standalone: true,
  imports: [RouterLink,MatCardModule, MatButtonModule,MatDividerModule, MatIconModule,FormsModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule],
  templateUrl: './result-search.component.html',
  styleUrl: './result-search.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultSearchComponent{

  product=input.required<Producto>();

  addToCart=output<Producto>();
  emailFormControl = new FormControl();

  numero:number=0;
  numeroFormControl = new FormControl();

  seleccionar(){
    this.numero=this.product().idProducto;
    console.log(this.numero);
  }

  add(event:Event){
    event.stopPropagation();
    event.preventDefault();
   this.addToCart.emit(this.product());
  }



}
