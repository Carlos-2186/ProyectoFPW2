import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FirebaseService, PATHFireBase } from '../../../services/firebase.service';
import { v4 as uuidv4 } from 'uuid';
import { AgenteModel } from '../../../models/agente.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-agentes',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule

  ],
  templateUrl: './form-agentes.component.html',
  styleUrls: ['./form-agentes.component.css']
})
export class FormAgentesComponent {
  fb = inject(FormBuilder);
  dbFire = inject(FirebaseService);

  @Input() data: AgenteModel | null = null;
  @Output() salir = new EventEmitter<void>();

  error: string = '';

  datosFormGroup = this.fb.group({
    nombre: ['', [Validators.required]],
    telefono: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]]
  });

  ngOnInit() {
    if (this.data) {
      this.datosFormGroup.setValue({
        nombre: this.data.nombre || '',
        telefono: this.data.telefono || '',
        email: this.data.email || ''
      });
    }
  }

  guardar() {
    if (this.datosFormGroup.invalid) {
      this.error = 'Complete los campos correctamente';
      return;
    }

    const agenteData = this.datosFormGroup.value;

    if (this.data?.id) {
      // Editar
      this.dbFire.edit(PATHFireBase.Agentes, this.data.id, agenteData);
    } else {
      // Nuevo
      const uid = uuidv4();
      this.dbFire.add(PATHFireBase.Agentes, uid, agenteData);
    }

    this.salir.emit();
  }
}
