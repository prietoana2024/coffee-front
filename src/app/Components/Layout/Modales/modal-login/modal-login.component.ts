/*import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';

//IMPORTACIONES PARA EL FORMULARIO

import {signal} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {FormControl, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {merge} from 'rxjs';

//importaciones para el clave
import {MatIconModule} from '@angular/material/icon';

//IMPORTACIONES PARA EL MODAL REGISTRAR

import {MatProgressBarModule} from '@angular/material/progress-bar';

//IMPORTACIONES PARA INICIAR SESION

import { Login } from '../../../../Interfaces/login';
import { ModalRegisterComponent } from '../modal-register/modal-register.component';

//IMPORTACIONES PARA EL EXPANSION PANEL
import {provideNativeDateAdapter} from '@angular/material/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatExpansionModule} from '@angular/material/expansion';
import { Usuario } from '../../../../Interfaces/usuario';

//RECUPERAR CONTRASEÑA

import { UsuarioService } from '../../../../Services/usuario.service';
import { ModalResetPwdComponent } from '../modal-reset-pwd/modal-reset-pwd.component';
@Component({
  selector: 'app-modal-login',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose, MatButtonModule,MatFormFieldModule, MatInputModule, FormsModule, ReactiveFormsModule, MatIconModule,
    MatExpansionModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule],
  templateUrl: './modal-login.component.html',
  styleUrl: './modal-login.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalLoginComponent {

dataUsuarios: Usuario[] = [];
user:any;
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
readonly dialog = inject(MatDialog);
  
    openDialog() {
      this.dialog.open(ModalRegisterComponent,{
        disableClose:true,
        width:"800px",
        height:"700px"
      });
      this.modalActual.close("true");
    }
  value = 0;
  bufferValue = 75;

  hide = signal(true);
  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }
  

  readonly email = new FormControl('', [Validators.required, Validators.email]);
  readonly clave = new FormControl('', [Validators.required, Validators.minLength(8)]);

  //RECUPERAR CLAVE
  readonly documento = new FormControl('', [Validators.required]);
  errorMessage = signal('');


  updateField(): void {
    console.log('Field is updated!');
  }
  constructor(
    private modalActual:MatDialogRef<ModalLoginComponent>,
   // private _usuarioServicio: UsuarioService
  ) 
  {
    merge(this.email.statusChanges, this.email.valueChanges)
    .pipe(takeUntilDestroyed())
    .subscribe(() => this.updateErrorMessage());
  }

  updateErrorMessage() {
    if (this.email.hasError('required')) {
      this.errorMessage.set('You must enter a value');
    } else if (this.email.hasError('email')) {
      this.errorMessage.set('Not a valid email');
    } else {
      this.errorMessage.set('');
    }
  }

  Login(){
    this.modalActual.close("true");
  }
  Registrate(){
    this.modalActual.close("true");
    //ABRIR OTRO MODAL
  }
  validPassword(){
    const correo:string=this.email.toString();
    const documento:string=this.documento.toString();
   
  }

    openResetPwd(){
      this.dialog.open(ModalResetPwdComponent,{
        disableClose:true,
        width:"800px",
        height:"700px"
      });
    }

  iniciarSesion(){
    this.value=20;

    const correo:string=this.email.toString();
    const clave:string=this.clave.toString();

    console.log(correo);
    console.log(clave);

    const request:Login={
      correo:correo,
      clave:clave
    }
    this.value=60;
    this.value=100;
   }

}*/
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { UsuarioService } from '../../../../Services/usuario.service';
import { Router } from '@angular/router';

// Material Imports
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatStepperModule } from '@angular/material/stepper';
import { ModalRegistrationComponent } from '../modal-registration/modal-registration.component';


@Component({
  selector: 'app-modal-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    MatStepperModule
  ],
  templateUrl: './modal-login.component.html',
  styleUrl: './modal-login.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ModalLoginComponent {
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

}