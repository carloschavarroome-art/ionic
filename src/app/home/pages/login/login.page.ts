import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { Router } from '@angular/router';

import {
  IonicModule,
  AlertController,
  LoadingController
} from '@ionic/angular';

import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonicModule
  ],
  templateUrl: './login.page.html',
  styleUrls: ["./login.page.css"]
})
export class LoginPage {

  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private alertCtrl: AlertController,
    private loadingCtrl: LoadingController
  ) {

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

  }

  async login() {

    if (this.loginForm.invalid) {
      return;
    }

    const loading = await this.loadingCtrl.create({
      message: 'Iniciando sesión...'
    });

    await loading.present();

    const { email, password } = this.loginForm.value;

    setTimeout(async () => {

      await loading.dismiss();

      const success = this.authService.login(
        email,
        password
      );

      if (success) {
        this.router.navigate(['/home']);
      } else {

        const alert = await this.alertCtrl.create({
          header: 'Error',
          message: 'Credenciales incorrectas',
          buttons: ['OK']
        });

        await alert.present();
      }

    }, 1500);

  }
}