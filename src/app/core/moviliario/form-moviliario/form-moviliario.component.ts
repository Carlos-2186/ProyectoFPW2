import { Component, inject, input, output, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { FirebaseService, PATHFireBase } from '../../../services/firebase.service';
import { v4 as uuidv4 } from 'uuid';
import { MobiliarioModel } from '../../../models/combos.model';

@Component({
  selector: 'app-form-moviliario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-moviliario.component.html',
  styleUrl: './form-moviliario.component.css'
})
export class FormMoviliarioComponent implements OnInit {
  data = input<MobiliarioModel | null>();
  salir = output<boolean>();

  fb = inject(FormBuilder);
  dbFire = inject(FirebaseService);
  error = signal<string>('');

  datosFormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    tipo: ['', Validators.required],
    cantidadDisponible: [0, [Validators.required, Validators.min(1)]],
    color: [''],
    material: [''],
    estado: ['', Validators.required],
    precioAlquiler: [0, [Validators.min(0)]],
  });

  ngOnInit() {
    if (this.data()) {
      this.datosFormGroup.patchValue(this.data()!);
    }
  }

  guardar() {
    Object.keys(this.datosFormGroup.controls).forEach(key => {
      this.datosFormGroup.get(key)?.markAsTouched();
    });

    if (this.datosFormGroup.invalid) {
      this.error.set('Corrige los errores del formulario');
      return;
    }

    const data = this.datosFormGroup.value;

    if (this.data()) {
      // Editar
      this.dbFire.edit(PATHFireBase.Mobiliario, this.data()!.id, data);
    } else {
      // Nuevo
      const uid = uuidv4();
      this.dbFire.add(PATHFireBase.Mobiliario, uid, data);
    }

    this.salir.emit(true);
  }

  onSalir() {
    this.salir.emit(true);
  }

  hasError(field: string) {
    const control = this.datosFormGroup.get(field);
    return !!(control && control.invalid && control.touched);
  }

  getErrorMessage(field: string): string {
    const control = this.datosFormGroup.get(field);
    if (!control?.errors) return '';
    if (control.errors['required']) return 'Campo obligatorio';
    if (control.errors['min']) return 'Debe ser un valor positivo';
    if (control.errors['minlength']) return `Mínimo ${control.errors['minlength'].requiredLength} caracteres`;
    return '';
  }
}
