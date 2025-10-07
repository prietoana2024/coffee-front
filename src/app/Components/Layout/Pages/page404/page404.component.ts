import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Category } from '../../../../Interfaces/category';
import { CategoryService } from '../../../../Services/category.service';

// Interface para Factory (ajusta según tu modelo)
interface Factory {
  id: number;
  name: string;
  price: number;
  categoryId: number;
  description?: string;
}

@Component({
  selector: 'app-page404',
  standalone: true,
  imports: [CommonModule,           // ← ESTE ES CRÍTICO para @if, @for y pipes
    ReactiveFormsModule,
    MatStepperModule, 
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatIconModule],
  templateUrl: './page404.component.html',
  styleUrl: './page404.component.css'
})
export class Page404Component implements OnInit {
   productos: Category[] = [];
  categoryForms: FormGroup[] = [];
  
  // Datos mock de factories - reemplaza con tu servicio real
  factories: Factory[] = [
    { id: 1, name: 'Factory A1', price: 100, categoryId: 1, description: 'Descripción Factory A1' },
    { id: 2, name: 'Factory A2', price: 150, categoryId: 1, description: 'Descripción Factory A2' },
    { id: 3, name: 'Factory B1', price: 200, categoryId: 2, description: 'Descripción Factory B1' },
    { id: 4, name: 'Factory C1', price: 300, categoryId: 3, description: 'Descripción Factory C1' },
    { id: 5, name: 'Factory C2', price: 250, categoryId: 3, description: 'Descripción Factory C2' },
  ];

  constructor(
    private _productoService: CategoryService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this._productoService.lista().subscribe({
      next: (data) => {
        console.log('Respuesta completa:', data);
        if (data.status) {
          this.productos = data.value;
          console.log('Productos cargados:', this.productos);
          console.log('Productos length:', this.productos.length);
          this.crearFormularios();
          console.log('Formularios creados:', this.categoryForms.length);
        }
      },
      error: (e) => {
        console.error('Error al cargar productos:', e);
      }
    });
  }

  crearFormularios(): void {
    this.categoryForms = this.productos.map(category => {
      const factoriesForCategory = this.getFactoriesByCategory(category.id);
      
      return this.fb.group({
        categoryId: [category.id],
        categoryName: [category.description],
        factories: this.fb.array(
          factoriesForCategory.map(factory => 
            this.fb.group({
              id: [factory.id],
              name: [factory.name],
              price: [factory.price],
              description: [factory.description || '']
            })
          )
        )
      });
    });
  }

  getFactoriesByCategory(categoryId: number): Factory[] {
    return this.factories.filter(factory => factory.categoryId === categoryId);
  }

  getFactoriesFormArray(formIndex: number): FormArray {
    return this.categoryForms[formIndex].get('factories') as FormArray;
  }

  agregarFactory(categoryFormIndex: number): void {
    const factoriesArray = this.getFactoriesFormArray(categoryFormIndex);
    const newFactory = this.fb.group({
      id: [0], // ID temporal para nuevas factories
      name: ['Nueva Factory'],
      price: [0],
      description: ['']
    });
    factoriesArray.push(newFactory);
  }

  eliminarFactory(categoryFormIndex: number, factoryIndex: number): void {
    const factoriesArray = this.getFactoriesFormArray(categoryFormIndex);
    factoriesArray.removeAt(factoryIndex);
  }

  guardarCambios(): void {
    console.log('Formularios guardados:', this.categoryForms.map(form => form.value));
    // Aquí implementarías la lógica para enviar los datos al backend
    alert('Cambios guardados! (Ver consola para los datos)');
  }

  onStepChange(event: any): void {
    console.log('Step changed to:', event.selectedIndex);
  }

}
