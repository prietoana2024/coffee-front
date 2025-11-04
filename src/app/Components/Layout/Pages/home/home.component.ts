import { Component, OnInit, OnDestroy, ChangeDetectorRef, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { Subscription, interval } from 'rxjs';
import { Category } from '../../../../Interfaces/category';
import { Factory } from '../../../../Interfaces/factory';
import { CategoryService } from '../../../../Services/category.service';
import { UtilidadService } from '../../../../Reutilizable/utilidad.service';
import { Principales } from '../principales/principales';
import { Levantes } from '../levantes/levantes';
import { Menores } from '../menores/menores';
import { Mezclas } from '../mezclas/mezclas';
import { Simples } from '../simples/simples';
import { Enmiendas } from '../enmiendas/enmiendas';
import { Platano } from '../platano/platano';
import { Complejos } from '../complejos/complejos';
import { ModalFactory } from '../../Modales/modal-factory/modal-factory';
import { GeolocationService } from '../../../../Services/geolocation.service';
import { Router } from '@angular/router';


interface CategoryConfig {
  id: number;
  title: string;
  icon: string;
  color: string;
  component: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatProgressBarModule,
    MatTooltipModule,
    // Componentes de categorías
    Principales,
    Levantes,
    Menores,
    Mezclas,
    Simples,
    Enmiendas,
    Platano,
    Complejos,
    //Sidebar
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {


  // Estados principales
  currentTime: Date = new Date();
  municipality: string = '';

  productos: Category[] = [];
  principalesData: any[] = []; // Datos específicos para principales
  isLoading: boolean = true;
  hasError: boolean = false;
  errorMessage: string = '';

  // Configuración de rotación
  currentCategoryIndex: number = 0;
  isRotating: boolean = true;
  rotationProgress: number = 0;
  rotationInterval = 3000; // 30 segundos
  private rotationCount: number = 0; 
  private readonly ROTATION_CYCLES_BEFORE_MULTIMEDIA = 1; // Ejemplo: 2 ciclos completos

  // Subscripciones
  private rotationSubscription?: Subscription;
  private progressSubscription?: Subscription;
  private clockSubscription?: Subscription; // 👈 Agrega esta

  // Categorías que rotan (excluyendo principales que está fijo)
  rotatableCategories: CategoryConfig[] = [
    {
      id: 2,
      title: 'LEVANTE',
      icon: 'wb_sunny',
      color: '#c2185b',
      component: 'levantes'
    },
    {
      id: 3,
      title: 'MENORES',
      icon: 'child_care',
      color: '#388e3c',
      component: 'menores'
    },
    {
      id: 4,
      title: 'MEZCLAS FISICAS',
      icon: 'science',
      color: '#0277bd',
      component: 'mezclas'
    },
    {
      id: 5,
      title: 'SIMPLES',
      icon: 'flash_on',
      color: '#f9a825',
      component: 'simples'
    },
    {
      id: 6,
      title: 'ENMIENDAS',
      icon: 'eco',
      color: '#7b1fa2',
      component: 'enmiendas'
    },
    {
      id: 7,
      title: 'PLATANO-BANANO',
      icon: 'nature',
      color: '#f57f17',
      component: 'platano'
    },
    {
      id: 15,
      title: 'COMPLEJOS',
      icon: 'build',
      color: '#f57c00',
      component: 'complejos'
    }
  ];

  constructor(
    private dialog: MatDialog,
    private _utilidadServicio: UtilidadService,
    private _productoService: CategoryService,
    private cdr: ChangeDetectorRef,
    private geoService: GeolocationService,
        private router: Router // 👈 Inyección

  ) {}

  ngOnInit(): void {
    console.log('🚀 HomeComponent inicializado - Nuevo diseño 3 columnas');
    this.startClock(); // 👈 CAMBIA: Usa RxJS en lugar de setInterval
    this.loadMunicipality(); // 👈 AGREGA: Carga y guarda el municipio
    
    this.cargarProductos();
    this.iniciarRotacion();
  }
  

  ngOnDestroy(): void {
    this.detenerRotacion();
        this.clockSubscription?.unsubscribe(); // 👈 AGREGA: Limpia el reloj

  }
 // === RELOJ CON RXJS ===
  private startClock(): void {
    this.currentTime = new Date();
    this.clockSubscription = interval(1000).subscribe(() => {
      this.currentTime = new Date();
      this.cdr.detectChanges();
    });
    console.log('🕐 Reloj iniciado');
  }

  // === MUNICIPIO CON LOCALSTORAGE ===
  private loadMunicipality(): void {
    // 1. Intenta cargar desde localStorage
    const savedMunicipality = localStorage.getItem('municipality');
    
    if (savedMunicipality) {
      this.municipality = savedMunicipality;
      console.log('📍 Municipio cargado desde localStorage:', this.municipality);
      this.cdr.detectChanges();
    } else {
      // 2. Si no existe, obtén de la API
      console.log('🌐 Obteniendo ubicación desde API...');
      this.geoService.getLocationInfo().subscribe({
        next: (data: any) => {
          this.municipality = data.city || 'Ubicación desconocida';
          
          // 👇 GUARDA EN LOCALSTORAGE
          localStorage.setItem('municipality', this.municipality);
          
          console.log('✅ Ubicación detectada y guardada:', this.municipality);
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error('❌ Error obteniendo ubicación:', error);
          this.municipality = 'No disponible';
          this.cdr.detectChanges();
        }
      });
    }
  }

  // === ACTUALIZA detenerRotacion() ===
  private detenerRotacion(): void {
    this.rotationSubscription?.unsubscribe();
    this.progressSubscription?.unsubscribe();
    // No agregues clockSubscription aquí, se limpia en ngOnDestroy
  }

  // === CARGA DE DATOS ===
  cargarProductos(): void {
    console.log('🔄 Iniciando carga de productos...');
    this.isLoading = true;
    this.hasError = false;
    this.errorMessage = '';
    this.productos = [];
    
    this._productoService.lista().subscribe({
      next: (response: any) => {
        console.log('📥 Respuesta del servicio:', response);
        this.isLoading = false;
        
        try {
          if (response && response.status === true && response.value && Array.isArray(response.value)) {
            const categorias: Category[] = response.value;
            console.log('📊 Categorías encontradas:', categorias.length);
            
            this.productos = categorias;
            this.filtrarCategorias();
            this.hasError = false;
            
            console.log('✅ Productos cargados exitosamente');
          } else {
            this.manejarError('Estructura de respuesta inválida');
          }
        } catch (error) {
          console.error('💥 Error procesando respuesta:', error);
          this.manejarError('Error procesando la respuesta del servidor');
        }
        
        this.cdr.detectChanges();
      },
      
      error: (error) => {
        console.error('🚨 Error HTTP:', error);
        this.isLoading = false;
        this.manejarError(`Error HTTP ${error.status || 'desconocido'}: ${error.message || 'Error de conexión'}`);
        this.cdr.detectChanges();
      }
    });
  }

  private filtrarCategorias(): void {
    // Filtrar datos específicos para principales (ID = 1)
    const principales = this.productos.find(p => p.id === 1);
    if (principales) {
      // Aquí puedes cargar datos específicos para principales
      this.principalesData = []; // Implementa la lógica según tus necesidades
    }

    // Actualizar categorías rotables disponibles
    this.rotatableCategories = this.rotatableCategories.filter(config => 
      this.productos.some(p => p.id === config.id)
    );
    
    console.log('🔄 Categorías rotables disponibles:', this.rotatableCategories.length);
  }

  private manejarError(mensaje: string): void {
    this.hasError = true;
    this.productos = [];
    this.principalesData = [];
    this.errorMessage = mensaje;
  }

  // === ROTACIÓN DE CATEGORÍAS ===
  iniciarRotacion(): void {
    if (this.rotatableCategories.length === 0) return;
    
    this.detenerRotacion();
    this.isRotating = true;
    this.rotationProgress = 0;

    // Intervalo principal de rotación
    this.rotationSubscription = interval(this.rotationInterval).subscribe(() => {
      this.nextCategory();
    });

    // Progreso visual (actualización cada 100ms)
    this.progressSubscription = interval(100).subscribe(() => {
      if (this.isRotating) {
        this.rotationProgress += (100 / (this.rotationInterval / 100));
        if (this.rotationProgress >= 100) {
          this.rotationProgress = 0;
        }
        this.cdr.detectChanges();
      }
    });

    console.log('▶️ Rotación iniciada');
  }

  pauseRotation(): void {
    this.isRotating = false;
    this.detenerRotacion();
    console.log('⏸️ Rotación pausada');
  }

  resumeRotation(): void {
    this.iniciarRotacion();
    console.log('▶️ Rotación reanudada');
  }
/*
  nextCategory(): void {
    if (this.rotatableCategories.length === 0) return;
    
    this.currentCategoryIndex = (this.currentCategoryIndex + 1) % this.rotatableCategories.length;
    this.rotationProgress = 0;
    
    console.log('➡️ Cambiando a categoría:', this.getCurrentCategoryTitle());
    this.cdr.detectChanges();
  }*/

    /*
    nextCategory(): void {
    if (this.rotatableCategories.length === 0) return;
    
    const nextIndex = (this.currentCategoryIndex + 1);

    if (nextIndex >= this.rotatableCategories.length) {
      // Fin del ciclo de rotación
      this.rotationCount++;
      this.currentCategoryIndex = 0; // Reiniciar el índice
      console.log(`🔄 Ciclo de rotación de categorías completado. Contador: ${this.rotationCount}`);

      if (this.rotationCount >= this.ROTATION_CYCLES_BEFORE_MULTIMEDIA) {
        // Detener la rotación y EMITIR el evento
        this.detenerRotacion();
        this.rotationCount = 0; // Resetear el contador
        this.startMultimedia.emit(); // 👈 EMITE EL EVENTO
        this.cdr.detectChanges();
        console.log('✅ Home: Emitiendo startMultimedia.');
        return; // Salir sin avanzar
      }
    } else {
      this.currentCategoryIndex = nextIndex;
    }

    this.rotationProgress = 0;
    console.log('➡️ Cambiando a categoría:', this.getCurrentCategoryTitle());
    this.cdr.detectChanges();
  }*/

     nextCategory(): void {
    if (this.rotatableCategories.length === 0) return;
    
    const nextIndex = (this.currentCategoryIndex + 1);

    if (nextIndex >= this.rotatableCategories.length) {
      this.rotationCount++;
      this.currentCategoryIndex = 0;

      if (this.rotationCount >= this.ROTATION_CYCLES_BEFORE_MULTIMEDIA) {
        // Detener la rotación y NAVEGAR a la ruta Multimedia
        this.detenerRotacion();
        this.rotationCount = 0;
        this.router.navigate(['/multimedia']); // 👈 Navegación
        this.cdr.detectChanges();
        console.log('✅ Home: Navegando a Multimedia.');
        return;
      }
    } else {
      this.currentCategoryIndex = nextIndex;
    }

    this.rotationProgress = 0;
    this.cdr.detectChanges();
  }

/*
  private detenerRotacion(): void {
    if (this.rotationSubscription) {
      this.rotationSubscription.unsubscribe();
      this.rotationSubscription = undefined;
    }
    
    if (this.progressSubscription) {
      this.progressSubscription.unsubscribe();
      this.progressSubscription = undefined;
    }
  }*/

  // === GETTERS PARA EL TEMPLATE ===
  getCurrentCategoryId(): number {
    if (this.rotatableCategories.length === 0) return 0;
    return this.rotatableCategories[this.currentCategoryIndex].id;
  }

  getCurrentCategoryTitle(): string {
    if (this.rotatableCategories.length === 0) return 'Sin categorías';
    return this.rotatableCategories[this.currentCategoryIndex].title;
  }

  getCurrentCategoryIcon(): string {
    if (this.rotatableCategories.length === 0) return 'help';
    return this.rotatableCategories[this.currentCategoryIndex].icon;
  }

  getCurrentCategoryColor(): string {
    if (this.rotatableCategories.length === 0) return '#666';
    return this.rotatableCategories[this.currentCategoryIndex].color;
  }

  // === MODAL FACTORY ===
  abrirModalFactory(idCategoria: number): void {
    console.log('🏭 Abriendo modal factory para categoría:', idCategoria);
    
    const dialogRef = this.dialog.open(ModalFactory, {
      disableClose: true,
      width: '600px',
      data: { 
        factory: null, // null indica que es un nuevo factory
        idCategoria: idCategoria
      }
    });

    dialogRef.afterClosed().subscribe(resultado => {
      if (resultado === "true") {
        console.log('✅ Factory creado exitosamente para categoría:', idCategoria);
        this.cargarProductos(); // Recargar datos
      }
    });
  }

  // === UTILIDADES ===
  retry(): void {
    console.log('🔄 Reintentando carga de datos...');
    this.cargarProductos();
  }

  get hasProductos(): boolean {
    return this.productos.length > 0;
  }

  get productosCount(): number {
    return this.productos.length;
  }

  // === DEBUG ===
  debugInfo(): void {
    console.log('=== DEBUG INFO ===');
    console.log('Productos:', this.productos.length);
    console.log('Principales data:', this.principalesData.length);
    console.log('Categorías rotables:', this.rotatableCategories.length);
    console.log('Categoría actual:', this.currentCategoryIndex);
    console.log('Está rotando:', this.isRotating);
    console.log('Progreso:', this.rotationProgress);
    console.log('==================');
  }
}