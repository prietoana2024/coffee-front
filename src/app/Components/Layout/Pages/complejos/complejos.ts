import { Component, OnInit, ChangeDetectorRef, HostListener } from '@angular/core';
import { Factory } from '../../../../Interfaces/factory';
import { FactoryService } from '../../../../Services/factory.service';
import { UtilidadService } from '../../../../Reutilizable/utilidad.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-complejos',
  imports: [CommonModule, 
    FormsModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule],
  templateUrl: './complejos.html',
  styleUrl: './complejos.css'
})
export class Complejos implements OnInit {
  

   // Propiedades de estado
  factorys1: Factory[] = [];
  factorys: Factory[] = [];
  isLoading: boolean = true;
  hasError: boolean = false;
  errorMessage: string = '';
  
  // Propiedades de edición
  editingId: number | null = null;
  editForm: Factory = this.getEmptyFactory();

  constructor(
    private _factorysService: FactoryService,
    private _utilidadServicio: UtilidadService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('🚀 PrincipalesComponent inicializado - Angular 20.0.0');
    this.cargarProductos();
  }
  formatDateForInput(date: string | Date | null): string {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) return '';
  
  return dateObj.toISOString().split('T')[0];
}

get displayFactorys(): Factory[] {
  const maxRows = 8;
  const currentFactorys = this.factorys1 || [];
  
  // Crear un array de exactamente 8 elementos
  const displayArray: Factory[] = [];
  
  for (let i = 0; i < maxRows; i++) {
    if (i < currentFactorys.length) {
      // Usar datos reales
      displayArray.push(currentFactorys[i]);
    } else {
      // Crear fila vacía
      displayArray.push({
        id: -i - 1, // ID negativo para filas vacías
        reference: '',
        value: 0,
        description: '',
        idPaypad: 1,
        dateCreated: '',
        idCategory: 15,
        isEmpty: true // Propiedad adicional para identificar filas vacías
      } as Factory & { isEmpty: boolean });
    }
  }
  
  return displayArray;
}
// Formatea la fecha para mostrar al usuario (formato legible)
formatDateForDisplay(date: string | Date | null): string {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (isNaN(dateObj.getTime())) return '';
  
  return dateObj.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
}


  cargarProductos(): void {
    console.log('🔄 Iniciando carga de factories para categoría PRINCIPALES...');
    this.isLoading = true;
    this.hasError = false;
    this.errorMessage = '';
    this.factorys = [];
    this.factorys1 = [];
    
    this._factorysService.lista().subscribe({
      next: (response: any) => {
        
        this.isLoading = false;
        
        try {
          // Verificar estructura de respuesta
          if (response && response.status === true && response.value && Array.isArray(response.value)) {
            console.log('✅ Estructura de respuesta válida para factories');
            
            const factories: Factory[] = response.value;
            console.log('📊 Factories encontrados:', factories.length);
            
            if (factories.length > 0) {
              console.log('🏭 Primer factory:', factories[0]);
              console.log('🏭 IDs de factories:', factories.map(f => f.id));
              console.log('🏭 Categorías:', factories.map(f => f.idCategory));
              
              this.factorys = factories;
              
              // Filtrar por categoría 1 (PRINCIPALES)
              this.factorys1 = this.factorys.filter(item => item.idCategory === 15);
              
              this.hasError = false;
              console.log('✅ Factories asignados - this.factorys1.length:', this.factorys1.length);
              
              if (this.factorys1.length === 0) {
                console.warn('⚠️ No hay factories para la categoría PRINCIPALES (id: 1)');
                this.errorMessage = 'No hay factories registrados para la categoría PRINCIPALES';
              }
            } else {
              console.warn('⚠️ Array de factories vacío');
              this.factorys = [];
              this.factorys1 = [];
              this.hasError = false;
              this.errorMessage = 'No hay factories disponibles';
            }
          } else {
            
            this.hasError = true;
            this.factorys = [];
            this.factorys1 = [];
            this.errorMessage = response?.msg || 'Estructura de respuesta inválida';
          }
          
        } catch (error) {
          this.hasError = true;
          this.factorys = [];
          this.factorys1 = [];
          this.errorMessage = 'Error procesando la respuesta del servidor';
        }
        
        // Forzar detección de cambios
        this.cdr.detectChanges();
        
      },
      
      error: (error) => {
        
        this.isLoading = false;
        this.hasError = true;
        this.factorys = [];
        this.factorys1 = [];
        this.errorMessage = `Error HTTP ${error.status || 'desconocido'}: ${error.message || 'Error de conexión'}`;
        this.cdr.detectChanges();
      },
      
      complete: () => {
        console.log('🏁 Observable de factories completado');
      }
    });
  }

  /*formatCurrency(value: number): string {
    if (value === null || value === undefined) return '0.00';
    return value.toLocaleString('es-CO', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }*/
formatCurrency(value: number): string {
  if (value === null || value === undefined) return '0';
  return value.toLocaleString('es-CO');
}

  trackByFn(index: number, item: Factory & { isEmpty?: boolean }): any {
  return item.isEmpty ? `empty-${index}` : item.id;
}

  editFactory(factory: Factory) {
    console.log('✏️ Editando factory:', factory);
    this.editingId = factory.id;
    this.editForm = { ...factory };
    
    // Debug: verificar que los datos se copiaron correctamente
    console.log('📝 EditForm después de copiar:', this.editForm);
    console.log('🆔 EditingId establecido:', this.editingId);
  }
  updateFactory() {
      if (!this.editForm || this.editingId === null) return;

      // NO sobrescribir la fecha - mantener la que editó el usuario
      // Solo asignar fecha actual si está vacía
      if (!this.editForm.dateCreated) {
        this.editForm.dateCreated = new Date().toISOString().split('T')[0];
      }

      // Llamar al servicio de actualización
      this.callUpdateService(this.editForm);
    }

    // Método para inicializar el formulario de edición
    startEdit(factory: Factory) {
      this.editingId = factory.id;
      this.editForm = {
        ...factory,
        // Convertir la fecha al formato correcto para el input
        dateCreated: this.formatDateForInput(factory.dateCreated)
      };
    }

    cancelEdit() {
      console.log('❌ Cancelando edición');
      this.editingId = null;
      this.editForm = this.getEmptyFactory();
    }

    retry(): void {
      console.log('🔄 Reintentando carga de factories...');
      this.cargarProductos();
    }

    private getEmptyFactory(): Factory {
      return {
        id: 0,
        reference: '',
        value: 0,
        description: '',
        idPaypad: 1,
        dateCreated: '', // Dejar vacío inicialmente
        idCategory: 15
      };
    }

    private callUpdateService(factory: Factory) {
      // Validar que la fecha tenga un formato válido antes de enviar
      const factoryToUpdate = {
        ...factory,
        // Convertir la fecha del input al formato que espera tu backend
        dateCreated: this.formatDateForBackend(factory.dateCreated)
      };

      console.log('Actualizando factory:', factoryToUpdate);
      
      this._factorysService.editar(factoryToUpdate).subscribe({
        next: (response) => {
          console.log('Factory actualizado exitosamente:', response);
          
          if (response && response.status) {
            // Actualizar en el array local
            const index = this.factorys.findIndex(f => f.id === this.editingId);
            if (index !== -1) {
              this.factorys[index] = { ...factoryToUpdate };
              // Volver a filtrar para categoría 1
              this.factorys1 = this.factorys.filter(item => item.idCategory === 15);
              this.cdr.detectChanges();
            }
            
            this._utilidadServicio.mostrarAlerta("Factory actualizado correctamente", "Éxito");
            this.cancelEdit();
            
          } else {
            console.error('Error en la respuesta:', response.msg);
            this._utilidadServicio.mostrarAlerta(response.msg || "Error al actualizar el factory", "Error");
          }
        },
        error: (error) => {
          console.error('Error al actualizar factory:', error);
          this._utilidadServicio.mostrarAlerta("Error de conexión al actualizar el factory", "Error");
        }
      });
    }

    // Método adicional para formatear fecha para el backend (si es necesario)
    private formatDateForBackend(date: string): string {
      if (!date) return '';
      
      return date;
    }

    // Método para validar fecha antes de guardar
    private isValidDate(dateString: string): boolean {
      if (!dateString) return false;
      const date = new Date(dateString);
      return !isNaN(date.getTime());
    }
  // Métodos de utilidad para el template
get hasFactories(): boolean {
  return true; // Siempre mostrar la tabla con las 8 filas
}
  get factoriesCount(): number {
    return this.factorys1.length;
  }

  // Debug method - puedes llamarlo desde el template para verificar
  debugEditForm() {
  }

 /* getDescriptionFontSize(description: string): string {
    if (!description || description.length <= 16) {
      return '44px'; // Tamaño original
    }
    return '38px'; // Tamaño reducido para descripciones largas
  }
*/
  formatCurrencyAlt(value: number): string {
  if (value === null || value === undefined) return '0';
  
  // Convertir a string, quitar todo después del punto o coma, y volver a número
  let cleanValue = value.toString().split('.')[0].split(',')[0];
  let numValue = parseInt(cleanValue);
  
  return numValue.toLocaleString('es-CO');
}



getCurrentScreenWidth(): number {
  return window.innerWidth;
}

// Método más agresivo para el tamaño de fuente de las descripciones
getDescriptionFontSize(description: string): string {
  const screenWidth = this.getCurrentScreenWidth();
  
  // Tamaños base para pantalla de 1920px
  const baseFontSize = description && description.length > 16 ? 38 : 44;
  
  // Calcular el factor de escala más agresivo
  let scaleFactor = 1;
  
  if (screenWidth <= 768) {
    scaleFactor = 0.4; // 40% del tamaño original
  } else if (screenWidth <= 992) {
    scaleFactor = 0.5; // 50% del tamaño original
  } else if (screenWidth <= 1200) {
    scaleFactor = 0.65; // 65% del tamaño original
  } else if (screenWidth <= 1400) {
    scaleFactor = 0.75; // 75% del tamaño original
  } else if (screenWidth <= 1600) {
    scaleFactor = 0.85; // 85% del tamaño original
  }
  
  const finalSize = Math.max(12, Math.round(baseFontSize * scaleFactor)); // Mínimo 12px
  return `${finalSize}px`;
}

// Método más agresivo para el tamaño de fuente de los valores
getValueFontSize(): string {
  const screenWidth = this.getCurrentScreenWidth();
  
  // Tamaño base para pantalla de 1920px
  const baseFontSize = 68;
  
  // Escalado muy agresivo para valores
  let scaleFactor = 1;
  
  if (screenWidth <= 768) {
    scaleFactor = 0.25; // 25% del tamaño original (17px)
  } else if (screenWidth <= 992) {
    scaleFactor = 0.35; // 35% del tamaño original (24px)
  } else if (screenWidth <= 1200) {
    scaleFactor = 0.5; // 50% del tamaño original (34px)
  } else if (screenWidth <= 1400) {
    scaleFactor = 0.65; // 65% del tamaño original (44px)
  } else if (screenWidth <= 1600) {
    scaleFactor = 0.8; // 80% del tamaño original (54px)
  }
  
  const finalSize = Math.max(14, Math.round(baseFontSize * scaleFactor)); // Mínimo 14px
  return `${finalSize}px`;
}

// Método para el tamaño de fuente de los headers
getHeaderFontSize(): string {
  const screenWidth = this.getCurrentScreenWidth();
  
  // Tamaño base para pantalla de 1920px
  const baseFontSize = 20;
  
  // Calcular el factor de escala
  let scaleFactor = 1;
  
  if (screenWidth <= 768) {
    scaleFactor = 0.6; // 60% del tamaño original
  } else if (screenWidth <= 992) {
    scaleFactor = 0.7; // 70% del tamaño original
  } else if (screenWidth <= 1200) {
    scaleFactor = 0.8; // 80% del tamaño original
  } else if (screenWidth <= 1400) {
    scaleFactor = 0.85; // 85% del tamaño original
  } else if (screenWidth <= 1600) {
    scaleFactor = 0.9; // 90% del tamaño original
  }
  
  const finalSize = Math.max(10, Math.round(baseFontSize * scaleFactor)); // Mínimo 10px
  return `${finalSize}px`;
}

// Listener mejorado para detectar cambios en el tamaño de la ventana
@HostListener('window:resize', ['$event'])
onResize(event: any) {
  // Debounce para evitar demasiadas actualizaciones
  clearTimeout(this.resizeTimeout);
  this.resizeTimeout = setTimeout(() => {
    this.cdr.detectChanges();
  }, 100);
}

// Propiedad para el timeout del resize
private resizeTimeout: any;
}

