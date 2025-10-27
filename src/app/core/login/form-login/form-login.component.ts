

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FirebaseService } from '../../../services/firebase.service';

@Component({
 selector: 'app-form-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form-login.component.html',
  styleUrl: './form-login.component.css'
})
export class FormLoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(private firebase: FirebaseService, private router: Router) {}

  async login() {
    this.error = '';
    try {
      const userCredential = await this.firebase.login({ email: this.email, password: this.password });
      console.log('Usuario logueado:', userCredential.user);
      this.router.navigate(['/']); // redirige al dashboard
    } catch (err: any) {
      this.error = err.message;
    }
  }

  async register() {
    this.error = '';
    try {
      const userCredential = await this.firebase.register({ email: this.email, password: this.password });
      console.log('Usuario registrado:', userCredential.user);
      this.router.navigate(['/dashboard']);
    } catch (err: any) {
      this.error = err.message;
    }
  }
}
