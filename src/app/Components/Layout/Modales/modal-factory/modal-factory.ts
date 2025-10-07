
import { Component, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { CommonModule } from '@angular/common';
import { FactoryService } from '../../../../Services/factory.service';
import { Factory } from '../../../../Interfaces/factory';
import { UtilidadService } from '../../../../Reutilizable/utilidad.service';

// Interface para los datos que recibe el modal
interface ModalData {
  factory: Factory | null;
  idCategoria: number;
}


@Component({
  selector: 'app-modal-factory',
  imports: [CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule],
  templateUrl: './modal-factory.html',
  styleUrl: './modal-factory.css'
})
export class ModalFactory  implements OnInit  {

  formularioUsuario: FormGroup;
  ocultarPassword: boolean = true;
  tituloAccion: string = "Agregar";
  botonAccion: string = "Guardar";
  idCategoria: number; // Nueva propiedad para almacenar el ID de categoría

  constructor(
    private modalActual: MatDialogRef<ModalFactory>,
    @Inject(MAT_DIALOG_DATA) public datos: ModalData,
    private fb: FormBuilder,
    private _factoryService: FactoryService,
    private _utilidadServicio: UtilidadService
  ) {
    this.formularioUsuario = this.fb.group({
      description: ['', Validators.required],
      reference: ['', Validators.required],
      value: ['', Validators.required],
      dateCreated: ['', Validators.required]
    });

    // Extraer los datos del modal
    this.idCategoria = this.datos.idCategoria;
    
    if (this.datos.factory != null) {
      this.tituloAccion = "Editar";
      this.botonAccion = "Actualizar";
    }
  }

  ngOnInit(): void {
    if (this.datos.factory != null) {
      this.formularioUsuario.patchValue({
        description: this.datos.factory.description,
        reference: this.datos.factory.reference,
        value: this.datos.factory.value,
        dateCreated: this.datos.factory.dateCreated
      });
    }
  }

  guardarEditar_Usuario() {
    const _factory: Factory = {
      id: this.datos.factory == null ? 0 : this.datos.factory.id,
      description: this.formularioUsuario.value.description,
      reference: this.formularioUsuario.value.reference,
      value: this.formularioUsuario.value.value,
      dateCreated: this.formularioUsuario.value.dateCreated,
      idPaypad: 1,
      idCategory: this.idCategoria // Usar el ID de categoría pasado desde el componente padre
    };

    if (this.datos.factory == null) {
      // Crear nuevo factory
      this._factoryService.guardar(_factory).subscribe({
        next: (data) => {
          if (data.status) {
            this._utilidadServicio.mostrarAlerta("El factor fue registrado", "Exito");
            this.modalActual.close("true");
          } else {
            this._utilidadServicio.mostrarAlerta("No se pudo registrar el factor", "Error");
          }
        },
        error: (e) => {
          console.error('Error al guardar:', e);
          this._utilidadServicio.mostrarAlerta("Error al registrar el factor", "Error");
        }
      });
    } else {
      // Editar factory existente
      this._factoryService.editar(_factory).subscribe({
        next: (data) => {
          if (data.status) {
            this._utilidadServicio.mostrarAlerta("El factor fue editado", "Exito");
            this.modalActual.close("true");
          } else {
            this._utilidadServicio.mostrarAlerta("No se pudo editar el factor", "Error");
          }
        },
        error: (e) => {
          console.error('Error al editar:', e);
          this._utilidadServicio.mostrarAlerta("Error al editar el factor", "Error");
        }
      });
    }
  }

  // Método para obtener el nombre de la categoría (opcional, para mostrar en el modal)
  obtenerNombreCategoria(): string {
    const categorias: { [key: number]: string } = {
      1: 'PRINCIPALES',
      2: 'LEVANTE', 
      3: 'MENORES',
      4: 'MEZCLAS FISICAS',
      5: 'SIMPLES', 
      6: 'ENMIENDAS',
      7: 'PLATANO-BANANO',
      15: 'COMPLEJOS'
    };
    return categorias[this.idCategoria] || `Categoría ${this.idCategoria}`;
  }

}
