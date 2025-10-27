import { Component, inject, input, output, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { FirebaseService, PATHFireBase } from '../../../services/firebase.service';
import { v4 as uuidv4 } from 'uuid';
import { SalonModel } from '../../../models/salon.model';

@Component({
  selector: 'app-form-salones',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-salones.component.html',
  styleUrl: './form-salones.component.css'
})
export class FormSalonesComponent implements OnInit {

  data = input<SalonModel | null>();
  salir = output<boolean>();
  fb = inject(FormBuilder);
  dbFire = inject(FirebaseService);
  error = signal<string>('');

  datosFormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    direccion: ['', [Validators.required]],
    capacidad: [0, [Validators.required, Validators.min(1)]],
    telefono: ['', [Validators.required]],
    precioPorHora: [0, [Validators.required, Validators.min(1)]],
    disponible: [true, [Validators.required]]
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
      this.error.set('Por favor, corrija los errores del formulario.');
      return;
    }

    const data = this.datosFormGroup.value;

    if (this.data()) {
      //Editar salón existente
      this.dbFire.edit(PATHFireBase.Salones, this.data()!.id, data);
    } else {
      //Nuevo salón
      const uid = uuidv4();
      this.dbFire.add(PATHFireBase.Salones, uid, data);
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
    if (control.errors['required']) return 'Este campo es obligatorio';
    if (control.errors['min']) return 'El valor debe ser mayor que 0';
    if (control.errors['minlength']) return 'Mínimo ' + control.errors['minlength'].requiredLength + ' caracteres';
    return '';
  }
}
