/*import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { UsuarioService } from '../../../../Services/usuario.service';
import { Router } from '@angular/router';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatStepperModule } from '@angular/material/stepper';
import { ModalLoginComponent } from '../modal-login/modal-login.component';

*/

import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { UsuarioService } from '../../../../Services/usuario.service';
import { Router, RouterLink } from '@angular/router';

// Material Imports
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatStepperModule } from '@angular/material/stepper';

import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { Barrio } from '../../../../Interfaces/barrio';
import { Sector } from '../../../../Interfaces/sector';
import { BarrioService } from '../../../../Services/barrio.service';
import { SectorService } from '../../../../Services/sector.service';

import { Inject} from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TipoPersona } from '../../../../Interfaces/tipo-persona';

@Component({
  selector: 'app-modal-registration',
  standalone: true,
  imports: [
    RouterLink,
      /*CommonModule,
      ReactiveFormsModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule,
      MatIconModule,
      MatDialogModule,
      MatProgressSpinnerModule,
      MatStepperModule*/
      CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    MatStepperModule,
    MatSelectModule,
    MatOptionModule  // Add this line
    ],
  templateUrl: './modal-registration.component.html',
  styleUrl: './modal-registration.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  
})
export class ModalRegistrationComponent implements OnInit {
  /*
 formularioLogin: FormGroup;
  formularioRecuperacion: FormGroup;
  formularioNuevaPassword: FormGroup;
  ocultarPassword: boolean = true;
  ocultarNuevaPassword: boolean = true;
  ocultarConfirmarPassword: boolean = true;
  mostrarLoading: boolean = false;
  mostrarRecuperacion: boolean = false;
  datosTelefono: string = ''; // Aquí guardarías el número parcial del teléfono
  
  constructor(
    private fb: FormBuilder,
    public modalActual: MatDialogRef<ModalLoginComponent>,
    private usuarioServicio: UsuarioService,
    private router: Router,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {
    this.formularioLogin = this.fb.group({
      correo: ['', [Validators.required, Validators.email]],
      clave: ['', [Validators.required]]
    });

    this.formularioRecuperacion = this.fb.group({
      cedula: ['', [Validators.required]],
      correo: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required]]
    });

    this.formularioNuevaPassword = this.fb.group({
      nuevaPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmarPassword: ['', [Validators.required]]
    }, { validator: this.checkPasswords });
  }

  checkPasswords(group: FormGroup) {
    const pass = group.get('nuevaPassword')?.value;
    const confirmPass = group.get('confirmarPassword')?.value;
    return pass === confirmPass ? null : { notSame: true };
  }

  iniciarSesion() {
    if (this.formularioLogin.valid) {
      this.mostrarLoading = true;
      this.usuarioServicio.iniciarSesion(this.formularioLogin.value).subscribe({
        next: (response) => {
          if (response.status) {
            localStorage.setItem('usuario', JSON.stringify(response.value));
            this.snackBar.open('¡Bienvenido al sistema!', 'Cerrar', {
              duration: 2000
            });
            this.modalActual.close();
            this.router.navigate(['/dashboard']);
          } else {
            this.snackBar.open(response.msg, 'Cerrar', {
              duration: 2000,
              panelClass: ['error-snackbar']
            });
          }
        },
        error: (e) => {
          console.error(e);
          this.snackBar.open('Ocurrió un error al iniciar sesión', 'Cerrar', {
            duration: 2000,
            panelClass: ['error-snackbar']
          });
        },
        complete: () => {
          this.mostrarLoading = false;
        }
      });
    }
  }

  validarDatosRecuperacion() {
    if (this.formularioRecuperacion.valid) {
      this.mostrarLoading = true;
      // Aquí iría la llamada al servicio para validar los datos
      // Por ahora simulamos una validación exitosa
      setTimeout(() => {
        this.mostrarLoading = false;
        // Si los datos son correctos, mostrar el formulario de nueva contraseña
        this.formularioRecuperacion.disable();
      }, 1000);
    }
  }

  cambiarPassword() {
    if (this.formularioNuevaPassword.valid) {
      this.mostrarLoading = true;
      // Aquí iría la llamada al servicio para cambiar la contraseña
      setTimeout(() => {
        this.mostrarLoading = false;
        this.snackBar.open('Contraseña actualizada exitosamente', 'Cerrar', {
          duration: 2000
        });
        this.mostrarRecuperacion = false;
        this.formularioRecuperacion.enable();
        this.formularioRecuperacion.reset();
        this.formularioNuevaPassword.reset();
      }, 1000);
    }
  }
*/

registrationForm!: FormGroup;  // Add the ! operator here
mostrarLoading: boolean = false;
ocultarPassword: boolean = true;

barrios: Barrio[] = [];
sectores: Sector[] = [];
tipoPersonas:TipoPersona[]=[];
user:any[]=[];

constructor(
  //private storageService: StorageUserService,
  private fb: FormBuilder,
  private usuarioServicio: UsuarioService,
  private router: Router,
  private snackBar: MatSnackBar,
  private dialog: MatDialog,
  private _barrioService:BarrioService,
  private _sectorService:SectorService,
  @Inject(MAT_DIALOG_DATA) public data: { barrios: Barrio[],sectores:Sector[],tipoPersona:TipoPersona[]},  // Inyectar la data completa
  public dialogRef: MatDialogRef<ModalRegistrationComponent>
  
) {
  this.initForm();


  this._sectorService.lista().subscribe({
    next: (data) => {
      if (data.status) {
        console.log(data.value);
        this.sectores=data.value;
      } else{
        console.log("error")
      }
    }
  });

}

goToThanks(){
  this.router.navigate(['thanks-register'],{queryParams:{name:'anils',firstname:'prieto'}})
}

  ngOnInit(): void {
    this.cargarBarriosYSectores();
    this.barrios = this.data.barrios;
    console.log(this.barrios);
    this.sectores=this.data.sectores;
    console.log(this.sectores);
    this.tipoPersonas=this.data.tipoPersona;
    console.log(this.tipoPersonas);


  }

  closeDialog(): void {
    this.dialogRef.close();  // Cierra el modal
  }
  
  private cargarBarriosYSectores(): void {
    // Load Barrios
    /*this.barrioServicio.lista().subscribe({
      next: (response) => {
        if (response.status) {
          this.barrios = response.value;
          console.log(response);
        } else {
          this.snackBar.open('Error al cargar barrios', 'Cerrar', {
            duration: 2000,
            panelClass: ['error-snackbar']
          });
        }
      },
      error: (error) => {
        console.error('Error cargando barrios:', error);
        this.snackBar.open('Error al cargar barrios', 'Cerrar', {
          duration: 2000,
          panelClass: ['error-snackbar']
        });
      }
    });

    // Load Sectores
    this.sectorServicio.lista().subscribe({
      next: (response) => {
        if (response.status) {
          this.sectores = response.value;
          console.log(response);
        } else {
          this.snackBar.open('Error al cargar sectores', 'Cerrar', {
            duration: 2000,
            panelClass: ['error-snackbar']
          });
        }
      },
      error: (error) => {
        console.error('Error cargando sectores:', error);
        this.snackBar.open('Error al cargar sectores', 'Cerrar', {
          duration: 2000,
          panelClass: ['error-snackbar']
        });
      }
    });*/
  }


  private initForm(): void {
    this.registrationForm = this.fb.group({
      nombre: ['', [Validators.required]],
      apellido: ['', [Validators.required]],
      tipoIdentificacion: ['', [Validators.required]],
      identificacion: ['', [Validators.required]],
      celular: ['', [Validators.required]],
      correo: ['', [Validators.required, Validators.email]],
      whatsapp: [''],
      idRol: [2, [Validators.required]],
      clave: ['', [Validators.required, Validators.minLength(8)]],
      idTipoPersona: [, [Validators.required]],
      nombreOrganizacion: [''],
      razonSocial: [''],
      nit: [''],
      rut: [''],
      domicilios: this.fb.array([])
    });

    // Subscribe to changes in idTipoPersona
    this.registrationForm.get('idTipoPersona')?.valueChanges.subscribe(value => {
      this.updateOrganizationFields(value);
    });
  }

  private updateOrganizationFields(tipoPersonaId: number): void {
    if (tipoPersonaId === 1) { // Person Natural
      this.registrationForm.patchValue({
        nombreOrganizacion: 'N/A',
        razonSocial: 'N/A',
        nit: 'N/A',
        rut: 'N/A'
      });
      
      // Disable the fields
      this.registrationForm.get('nombreOrganizacion')?.disable();
      this.registrationForm.get('razonSocial')?.disable();
      this.registrationForm.get('nit')?.disable();
      this.registrationForm.get('rut')?.disable();
    } else { // Person Juridica
      // Enable the fields and clear them
      this.registrationForm.get('nombreOrganizacion')?.enable();
      this.registrationForm.get('razonSocial')?.enable();
      this.registrationForm.get('nit')?.enable();
      this.registrationForm.get('rut')?.enable();
      
      this.registrationForm.patchValue({
        nombreOrganizacion: '',
        razonSocial: '',
        nit: '',
        rut: ''
      });
    }
  }
  
  get domiciliosArray(): FormArray {
    return this.registrationForm.get('domicilios') as FormArray;
  }

  createDomicilioFormGroup(): FormGroup {
    return this.fb.group({
      nombre: ['', [Validators.required]],
      direccion: ['', [Validators.required]],
      recibe: ['', [Validators.required]],
      fachada: [''],
      referencia: [''],
      fijo: [''],
      whatsapp: [''],
      celular1: [''],
      celular2: [''],
      notas: [''],
      fotoRecibe: [''],
      coordenadas: [''],
      idBarrio: [, [Validators.required]],
      idSector: [, [Validators.required]],
      precioTexto: ['']
    });
  }

  addDomicilio(): void {
    this.domiciliosArray.push(this.createDomicilioFormGroup());
  }

  removeDomicilio(index: number): void {
    this.domiciliosArray.removeAt(index);
  }
  saveUser(): void {
    //this.storageService.saveData('userCreate', this.userData);
  }
  onSubmit(): void {
   /* if (this.registrationForm.valid) {
      this.mostrarLoading = true;
      const userData = {
        ...this.registrationForm.value,
        esActivo: 1,
        idCuenta: 1, // Set default or get from your business logic
        domiciliosDTO: this.registrationForm.value.domicilios.map((domicilio: any) => ({
          ...domicilio,
          esActivo: 1,
          fechaRegistro: new Date().toISOString()
        }))
        
      };*/
      const userData = {
        ...this.registrationForm.value,
        esActivo: 1,
        idCuenta: 1, // Set default or get from your business logic
        domiciliosDTO: this.registrationForm.value.domicilios.map((domicilio: any) => ({
          ...domicilio,
          esActivo: 1,
          fechaRegistro: new Date().toISOString()
        }))
        
      };
      /*this.registrationForm = this.fb.group({
        nombre: ['', [Validators.required]],
        apellido: ['', [Validators.required]],
        tipoIdentificacion: ['', [Validators.required]],
        identificacion: ['', [Validators.required]],
        celular: ['', [Validators.required]],
        correo: ['', [Validators.required, Validators.email]],
        whatsapp: [''],
        idRol: [2, [Validators.required]],
        clave: ['', [Validators.required, Validators.minLength(8)]],
        idTipoPersona: [, [Validators.required]],
        nombreOrganizacion: [''],
        razonSocial: [''],
        nit: [''],
        rut: [''],
        domicilios: this.fb.array([])*/
      //this.router.navigate(['thanks-register'],{queryParams:{name:'anils',firstname:'prieto'}})
      this.router.navigate(['thanks-register'],{queryParams:{name:'prieto',firstname:'prieto',tipoIdentificacion:'prieto'}})
      //localStorage.setItem('userCreate',JSON.stringify(userData));
      //this.storageService.saveData('userCreate',userData);
    /*
      this.usuarioServicio.guardar(userData).subscribe({
        next: (response) => {
          if (response.status) {
            this.snackBar.open('Usuario registrado exitosamente', 'Cerrar', {
              duration: 2000
            });
            this.router.navigate(['/login']);
          } else {
            this.snackBar.open(response.msg, 'Cerrar', {
              duration: 2000,
              panelClass: ['error-snackbar']
            });
          }
        },
        error: (error) => {
          console.error(error);
          this.snackBar.open('Error al registrar usuario', 'Cerrar', {
            duration: 2000,
            panelClass: ['error-snackbar']
          });
        },
        complete: () => {
          this.mostrarLoading = false;
        }
      });*/
    
  }
  saveUserData(userData: any): void {
    localStorage.setItem('userCreate', JSON.stringify(userData));
  }
  createUser(){
    if (this.registrationForm!=null) {
      this.mostrarLoading = true;
      const userData = {
        ...this.registrationForm.value,
        esActivo: 1,
        idCuenta:this.registrationForm.value.identificacion, // Set default or get from your business logic
        domiciliosDTO: this.registrationForm.value.domicilios.map((domicilio: any) => ({
          ...domicilio,
          esActivo: 1,
          fechaRegistro: new Date().toISOString()
        }))
        
      };
      console.log(userData);
      this.usuarioServicio.guardar(userData).subscribe({
        next: (response) => {
          if (response.status) {
            this.snackBar.open('Usuario registrado exitosamente', 'Cerrar', {
              duration: 2000
            });
            this.router.navigate(['/login']);
          } else {
            this.snackBar.open(response.msg, 'Cerrar', {
              duration: 2000,
              panelClass: ['error-snackbar']
            });
          }
        },
        error: (error) => {
          console.error(error);
          this.snackBar.open('Error al registrar usuario', 'Cerrar', {
            duration: 2000,
            panelClass: ['error-snackbar']
          });
        },
        complete: () => {
          this.mostrarLoading = false;
        }
      });
  }
 }

}
