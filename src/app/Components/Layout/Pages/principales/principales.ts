import { Component, HostListener, OnInit } from '@angular/core';
import { Factory } from '../../../../Interfaces/factory';
import { FactoryService } from '../../../../Services/factory.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-principales',
  imports: [CommonModule, FormsModule],
  templateUrl: './principales.html',
  styleUrl: './principales.css'
})
export class Principales implements OnInit{

     factorys1: Factory[] = [];
isLoading: boolean = false;
lastUpdateTime: Date = new Date();
    factorys: Factory[] = [];
    editingId: number | null = null;
    editForm: Factory = this.getEmptyFactory();
  

  constructor(
    private _factorysService: FactoryService
  ) {}

  ngOnInit(): void {
    console.log('🚀 HomeComponent inicializado - Angular 20.0.0');
    this.cargarProductos();
  }
/*
 cargarProductos(): void {
    this._factorysService.lista().subscribe({
      next: (data) => {
        if (data.status) {
          this.factorys = data.value;
          console.log('Todos los factorys:', this.factorys);
          
          // Filtrar por categoría 1
          this.factorys1 = this.factorys.filter(item => item.idCategory === 15);
          console.log('Factorys filtrados:', this.factorys1);
          console.log('Cantidad filtrada:', this.factorys1.length);
        } else {
          console.log("Error al cargar los datos");
          this.factorys1 = []; // Limpiar en caso de error
        }
      },
      error: (error) => {
        console.error('Error:', error);
        this.factorys1 = []; // Limpiar en caso de error
      }
    });
  }
  formatCurrency(value: number): string {
      if (value === null || value === undefined) return '0.00';
      return value.toLocaleString('es-CO', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    }*/

  trackByFn(index: number, item: any): any {
    return item.id;
  }


  private getEmptyFactory(): Factory {
    return {
      id: 0,
      reference: '',
      value: 0,
      description: '',
      idPaypad: 0,
      dateCreated: '',
      idCategory: 0
    };
  
  }


getCurrentDay(): string {
  const today = new Date();
  return today.getDate().toString();
}

getCurrentMonth(): string {
  const today = new Date();
  const months = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 
                  'JUL', 'AGO', 'SEPT', 'OCT', 'NOV', 'DIC'];
  return months[today.getMonth()];
}

getCurrentYear(): string {
  const today = new Date();
  return today.getFullYear().toString();
}

getLastUpdate(): string {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

// Método para destacar ciertos precios (puedes personalizar la lógica)
isDestacado(factory: Factory): boolean {
  // Ejemplo: destacar precios mayores a 3,000,000
  return factory.value > 3000000;
}

// Método para mostrar tendencia de precios (opcional)
getTendencia(factory: Factory): boolean {
  // Puedes implementar lógica para comparar con precios anteriores
  // Por ahora retorna false, pero puedes expandir esta funcionalidad
  return false;
}

getTendenciaClass(factory: Factory): string {
  // Lógica para determinar si el precio subió, bajó o se mantiene
  // Ejemplo básico basado en el valor
  if (factory.value > 3000000) return 'positivo';
  if (factory.value < 2900000) return 'negativo';
  return 'neutral';
}

getTendenciaIcon(factory: Factory): string {
  const tendenciaClass = this.getTendenciaClass(factory);
  switch (tendenciaClass) {
    case 'positivo': return '↗';
    case 'negativo': return '↘';
    default: return '→';
  }
}

// Actualizar el método cargarProductos para incluir loading state:
cargarProductos(): void {
  this.isLoading = true;
  this._factorysService.lista().subscribe({
    next: (data) => {
      this.isLoading = false;
      this.lastUpdateTime = new Date();
      
      if (data.status) {
        this.factorys = data.value;
        console.log('Todos los factorys:', this.factorys);
                   
        // Filtrar por categoría 15 (según tu código)
        this.factorys1 = this.factorys.filter(item => item.idCategory === 15);
        console.log('Factorys filtrados:', this.factorys1);
        console.log('Cantidad filtrada:', this.factorys1.length);
      } else {
        console.log("Error al cargar los datos");
        this.factorys1 = [];
      }
    },
    error: (error) => {
      console.error('Error:', error);
      this.isLoading = false;
      this.factorys1 = [];
    }
  });
}

// Método mejorado para formatear moneda (sobrescribe el existente)
formatCurrency(value: number): string {
  if (value === null || value === undefined) return '0';
  
  // Formatear como en la imagen: 2.920.000 (sin decimales)
  return Math.round(value).toLocaleString('es-CO');
}
getCurrentScreenWidth(): number {
  return window.innerWidth;
}

// Método dinámico para el tamaño de fuente de los valores de precios
/*getPrecioValorFontSize(): string {
  const screenWidth = this.getCurrentScreenWidth();
  
  // Tamaño base para pantalla de 1920px
  const baseFontSize = 65;
  
  // Calcular el factor de escala basado en el ancho disponible
  let scaleFactor = 1;
  
  if (screenWidth <= 768) {
    scaleFactor = 0.3; // 30% del tamaño original (20px)
  } else if (screenWidth <= 992) {
    scaleFactor = 0.4; // 40% del tamaño original (26px)
  } else if (screenWidth <= 1200) {
    scaleFactor = 0.55; // 55% del tamaño original (36px)
  } else if (screenWidth <= 1400) {
    scaleFactor = 0.7; // 70% del tamaño original (46px)
  } else if (screenWidth <= 1600) {
    scaleFactor = 0.85; // 85% del tamaño original (55px)
  }
  
  const finalSize = Math.max(16, Math.round(baseFontSize * scaleFactor)); // Mínimo 16px
  return `${finalSize}px`;
}*/

// Método dinámico para el tamaño de fuente de las etiquetas/descripciones
/*getPrecioLabelFontSize(): string {
  const screenWidth = this.getCurrentScreenWidth();
  
  // Tamaño base para pantalla de 1920px
  const baseFontSize = 20;
  
  // Calcular el factor de escala
  let scaleFactor = 1;
  
  if (screenWidth <= 768) {
    scaleFactor = 0.5; // 50% del tamaño original (10px)
  } else if (screenWidth <= 992) {
    scaleFactor = 0.6; // 60% del tamaño original (12px)
  } else if (screenWidth <= 1200) {
    scaleFactor = 0.7; // 70% del tamaño original (14px)
  } else if (screenWidth <= 1400) {
    scaleFactor = 0.8; // 80% del tamaño original (16px)
  } else if (screenWidth <= 1600) {
    scaleFactor = 0.9; // 90% del tamaño original (18px)
  }
  
  const finalSize = Math.max(8, Math.round(baseFontSize * scaleFactor)); // Mínimo 8px
  return `${finalSize}px`;
}
*/
// Método dinámico para la altura de los items de precio

/*
getPrecioItemHeight(): string {
  const screenWidth = this.getCurrentScreenWidth();
  
  // Altura base para pantalla de 1920px
  const baseHeight = 106;
  
  // Calcular el factor de escala
  let scaleFactor = 1;
  
  if (screenWidth <= 768) {
    scaleFactor = 0.6; // 60% de la altura original (64px)
  } else if (screenWidth <= 992) {
    scaleFactor = 0.7; // 70% de la altura original (74px)
  } else if (screenWidth <= 1200) {
    scaleFactor = 0.8; // 80% de la altura original (85px)
  } else if (screenWidth <= 1400) {
    scaleFactor = 0.9; // 90% de la altura original (95px)
  }
  
  const finalHeight = Math.max(50, Math.round(baseHeight * scaleFactor)); // Mínimo 50px
  return `${finalHeight}px`;
}*/

getPrecioItemHeight(): string {
  const screenWidth = this.getCurrentScreenWidth();
  const screenHeight = window.innerHeight;
  const cantidadItems = this.factorys1.length || 1;
  
  // Altura base para pantalla de 1920px con 5 items
  const baseHeight = 106;
  
  // Si es pantalla grande (1920px o más)
  if (screenWidth >= 1920) {
    // Calcular altura disponible (restando header)
    const headerHeight = 200; // Aproximado del header con logo y fecha
    const availableHeight = screenHeight - headerHeight - 50; // 50px de padding
    
    // Distribuir el espacio disponible entre los items
    const dynamicHeight = Math.floor(availableHeight / cantidadItems);
    
    // Establecer límites razonables
    const minHeight = 80;
    const maxHeight = 180;
    
    return `${Math.min(maxHeight, Math.max(minHeight, dynamicHeight))}px`;
  }
  
  // Para pantallas más pequeñas, usar escala proporcional
  let scaleFactor = 1;
  
  if (screenWidth <= 768) {
    scaleFactor = 0.6;
  } else if (screenWidth <= 992) {
    scaleFactor = 0.7;
  } else if (screenWidth <= 1200) {
    scaleFactor = 0.8;
  } else if (screenWidth <= 1400) {
    scaleFactor = 0.9;
  } else if (screenWidth <= 1600) {
    scaleFactor = 0.95;
  }
  
  const finalHeight = Math.max(50, Math.round(baseHeight * scaleFactor));
  return `${finalHeight}px`;
}

// Añade también este método para tamaños de fuente más grandes en pantallas de 1920px
getPrecioValorFontSize(): string {
  const screenWidth = this.getCurrentScreenWidth();
  const cantidadItems = this.factorys1.length || 1;
  
  // Tamaño base ajustado según cantidad de items
  let baseFontSize = 65;
  
  // Si es pantalla de 1920px, aumentar el tamaño según items disponibles
  if (screenWidth >= 1920) {
    if (cantidadItems <= 3) {
      baseFontSize = 85; // Textos más grandes si hay pocos items
    } else if (cantidadItems <= 5) {
      baseFontSize = 85;
    }
  }
  
  let scaleFactor = 1;
  
  if (screenWidth <= 768) {
    scaleFactor = 0.3;
  } else if (screenWidth <= 992) {
    scaleFactor = 0.4;
  } else if (screenWidth <= 1200) {
    scaleFactor = 0.55;
  } else if (screenWidth <= 1400) {
    scaleFactor = 0.7;
  } else if (screenWidth <= 1600) {
    scaleFactor = 0.85;
  }
  
  const finalSize = Math.max(16, Math.round(baseFontSize * scaleFactor));
  return `${finalSize}px`;
}

getPrecioLabelFontSize(): string {
  const screenWidth = this.getCurrentScreenWidth();
  const cantidadItems = this.factorys1.length || 1;
  
  // Tamaño base ajustado
  let baseFontSize = 20;
  
  // Si es pantalla de 1920px, aumentar el tamaño
  if (screenWidth >= 1920) {
    if (cantidadItems <= 3) {
      baseFontSize = 28;
    } else if (cantidadItems <= 5) {
      baseFontSize = 24;
    }
  }
  
  let scaleFactor = 1;
  
  if (screenWidth <= 768) {
    scaleFactor = 0.5;
  } else if (screenWidth <= 992) {
    scaleFactor = 0.6;
  } else if (screenWidth <= 1200) {
    scaleFactor = 0.7;
  } else if (screenWidth <= 1400) {
    scaleFactor = 0.8;
  } else if (screenWidth <= 1600) {
    scaleFactor = 0.9;
  }
  
  const finalSize = Math.max(8, Math.round(baseFontSize * scaleFactor));
  return `${finalSize}px`;
}

// Listener para detectar cambios en el tamaño de la ventana
@HostListener('window:resize', ['$event'])
onResize(event: any) {
  // Debounce para evitar demasiadas actualizaciones
  clearTimeout(this.resizeTimeout);
  this.resizeTimeout = setTimeout(() => {
    // Forzar detección de cambios si tienes ChangeDetectorRef
    // this.cdr.detectChanges();
  }, 100);
}

// Propiedad para el timeout del resize
private resizeTimeout: any;
}