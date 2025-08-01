import {Component,inject} from '@angular/core';
import {
  FormControl,
  FormGroupDirective,
  NgForm,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import {ErrorStateMatcher} from '@angular/material/core';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';


import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatButtonModule} from '@angular/material/button';

/** Error when invalid control is dirty, touched, or submitted. */

import { Usuario } from '../../../../Interfaces/usuario';

//RECUPERAR CONTRASEÑA

import { UsuarioService } from '../../../../Services/usuario.service';
import { HeaderHomeComponent } from '../../Headers/header-home/header-home.component';


import { SharedDataService } from '../../../../Services/shared-data.service';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-modal-reset-pwd',
  standalone: true,
  imports: [FormsModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule,MatButtonModule, MatDividerModule, MatIconModule,SharedDataService,Subscription],
  templateUrl: './modal-reset-pwd.component.html',
  styleUrl: './modal-reset-pwd.component.css',
})
export class ModalResetPwdComponent {
  emailFormControl = new FormControl('', [Validators.required, Validators.email]);
  numberFormControl = new FormControl( [Validators.required, Validators.minLength(7)]);
  documentFormControl = new FormControl( [Validators.required]);

  usuarios:Usuario[]=[];

 // private subscription: Subscription;
 /*                                     
  constructor(private sharedDataService: SharedDataService) {
    this.subscription = this.sharedDataService.currentUsers.subscribe(users => {
      this.usuarios = users;
    });
  }*/

  ngOnDestroy() {
   // this.subscription.unsubscribe(); // Limpia la suscripción al destruir el componente
  }

 // matcher = new MyErrorStateMatcher();
  nextStep() {
    console.log("fff");
    console.log(this.usuarios); // Tu lógica aquí
  }
}
