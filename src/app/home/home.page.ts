import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonFooter,
  IonIcon,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput
} from '@ionic/angular/standalone';

import { FormsModule } from '@angular/forms';

import { addIcons } from 'ionicons';
import {
  chevronUpOutline,
  chevronDownOutline
} from 'ionicons/icons';

import { Preferences } from '@capacitor/preferences';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonFooter,
    IonIcon,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    FormsModule
  ]
})
export class HomePage {

  // ===== CONTADOR =====
  public num: number = 0;
  public readonly min: number = 0;
  public readonly max: number = 9999;

  private readonly KEY_NUMBER: string = 'ddr_key_number';

  // ===== CALCULADORA =====
  public num1: number = 0;
  public num2: number = 0;
  public resultado: number = 0;

  constructor() {

    addIcons({
      'chevron-up-outline': chevronUpOutline,
      'chevron-down-outline': chevronDownOutline
    });

  }

  // ===== CARGAR DATOS =====
  async ionViewDidEnter() {

    console.log('ionViewDidEnter');

    const counterPreferences = await Preferences.get({
      key: this.KEY_NUMBER
    });

    if (counterPreferences.value) {

      const num = +counterPreferences.value;

      if (isNaN(num) || num < this.min || num > this.max) {
        this.num = this.min;
      } else {
        this.num = num;
      }

    }

  }

  // ===== CONTADOR =====
  async up() {

    if (this.num < this.max) {

      this.num++;

      await this.saveNumber();

      console.log('numero despues de up: ' + this.num);

    }

  }

  async down() {

    if (this.num > this.min) {

      this.num--;

      await this.saveNumber();

    }

    console.log('numero despues de down: ' + this.num);

  }

  async saveNumber() {

    await Preferences.set({
      key: this.KEY_NUMBER,
      value: this.num.toString()
    });

  }

  // ===== CALCULADORA =====
  sumar() {
    this.resultado = this.num1 + this.num2;
  }

  restar() {
    this.resultado = this.num1 - this.num2;
  }

  multiplicar() {
    this.resultado = this.num1 * this.num2;
  }

  dividir() {

    if (this.num2 === 0) {
      alert('No se puede dividir por cero');
      return;
    }

    this.resultado = this.num1 / this.num2;

  }

}