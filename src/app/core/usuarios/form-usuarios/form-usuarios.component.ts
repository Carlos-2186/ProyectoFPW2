import { Component, inject, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { FirebaseService, PATHFireBase } from '../../../services/firebase.service';
import { v4 as uuidv4 } from 'uuid';
import { UsuarioModel } from '../../../models/usuario.model';

@Component({
  selector: 'app-form-usuarios',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-usuarios.component.html',
  styleUrl: './form-usuarios.component.css'
})
export class FormUsuariosComponent {
  usuario = input<UsuarioModel | null>(null);
  editando = input<boolean>(false);
  cerrar = output<void>();

  fb = inject(FormBuilder);
  dbFire = inject(FirebaseService);
  error = signal<string>('');

  datosFormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]]
  });

  ngOnInit() {
    if (this.usuario()) {
      this.datosFormGroup.patchValue({
        name: this.usuario()?.nombre,
        email: this.usuario()?.email
      });
    }
  }

  guardar() {
    Object.keys(this.datosFormGroup.controls).forEach(key => {
      this.datosFormGroup.get(key)?.markAsTouched();
    });

    if (this.datosFormGroup.invalid) {
      this.error.set('Corregir los errores');
      return;
    }

    const data = {
      nombre: this.datosFormGroup.value.name,
      email: this.datosFormGroup.value.email,
    };

    if (this.editando()) {
      // Editar
      this.dbFire.edit(PATHFireBase.Usuarios, this.usuario()?.id ?? '', data);
      alert('Usuario actualizado correctamente.');
    } else {
      // Nuevo
      const uid = uuidv4();
      this.dbFire.add(PATHFireBase.Usuarios, uid, data);
      alert(' Usuario agregado correctamente.');
    }

    this.cerrar.emit();
  }

  hasError(field: string) {
    const control = this.datosFormGroup.get(field);
    return !!(control && control.invalid && control.touched);
  }

  getErrorMessage(field: string): string {
    const control1 = this.datosFormGroup.get(field);
    if (!control1?.errors) return '';
    if (control1.errors['required']) return 'Este campo es obligatorio';
    if (control1.errors['email']) return 'Este campo no es un email válido';
    if (control1.errors['minlength'])
      return `Debe tener al menos ${control1.errors['minlength'].requiredLength} caracteres`;
    return '';
  }
}
