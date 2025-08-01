import {Component, signal} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatSidenavModule} from '@angular/material/sidenav';
import { ShopComponent } from '../../Pages/shop/shop.component';

import {MatMenuModule} from '@angular/material/menu';
import { Category } from '../../../../Interfaces/category';
import { CategoryService } from '../../../../Services/category.service';

import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatListModule} from '@angular/material/list';
import { FactoryService } from '../../../../Services/factory.service';
import { Factory } from '../../../../Interfaces/factory';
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
import { ProductCardComponent } from '../../Products/product-card/product-card.component';
@Component({
  selector: 'app-sidebar1',
  standalone: true,
  imports: [MatSidenavModule, MatButtonModule,ShopComponent,MatListModule, FormsModule, ReactiveFormsModule,MatButtonModule,
    MatExpansionModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,MatMenuModule,ProductCardComponent],
  templateUrl: './sidebar1.component.html',
  styleUrl: './sidebar1.component.css',
  providers: [provideNativeDateAdapter()],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar1Component {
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

  category:Category[]=[];
  factorys:Factory[]=[];

  //
    categoryData:Category[]=[];
  form: FormGroup;

  formCategory: FormGroup;

  seleccionado1:number=0;

  
  seleccionadoControl = new FormControl();

  shoes: Shoes[] = [
    {value: 'boots', name: 'Boots'},
    {value: 'clogs', name: 'Clogs'},
    {value: 'loafers', name: 'Loafers'},
    {value: 'moccasins', name: 'Moccasins'},
    {value: 'sneakers', name: 'Sneakers'},
  ];
  shoesControl = new FormControl();

  categoryControl = new FormControl();

  categoriaSeleccionado:number=0;
  constructor(
    private _categoryservice:CategoryService,
    public _factoryService:FactoryService
  )
  {

    this._factoryService.lista().subscribe({
      next:(data)=>{
        if(data.status)
        this.factorys=data.value;
        console.log(this.factorys);
      },
      error:(e)=>{}
    })

 this.formCategory = new FormGroup({
      items: this.categoryControl,
    });

    this.form = new FormGroup({
      clothes: this.shoesControl,
    });

    this._categoryservice.lista().subscribe({
      next:(data)=>{
        if(data.status)
        this.categoryData=data.value;
        this.length=data.value.length;
        console.log(this.categoryData);

      },
      error:(e)=>{}
    })

  }

  subCategoria(id:number){
  console.log(id);

  }

  seleccionado(id:number){
    console.log(id);
    const products=this.factorys.filter(p=>p.idCategory==id);
        //this.length=data.value.length;
      this.factorys=products;
     console.log(this.factorys);
    
    }
}
