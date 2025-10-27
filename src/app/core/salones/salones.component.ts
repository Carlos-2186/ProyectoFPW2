import { Component, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FirebaseService, PATHFireBase } from '../../services/firebase.service';
import { FormSalonesComponent } from './form-salones/form-salones.component';
import { SalonModel } from '../../models/salon.model';

@Component({
  selector: 'app-salones',
  standalone: true,
  imports: [CommonModule, FormSalonesComponent],
  templateUrl: './salones.component.html',
  styleUrl: './salones.component.css'
})
export class SalonesComponent {
  private fireDb = inject(FirebaseService);
  private path = PATHFireBase.Salones;

  error = signal<string | undefined>('');
  salonesResource = this.fireDb.createResource(this.path);

  
  searchTerm = signal<string>('');
  currentPage = signal<number>(1);
  itemsPerPage = 5;

 
  modal = signal<boolean>(false);
  formVisible = signal<boolean>(false);
  dialogVisible = signal<boolean>(false);
  itemSelect = signal<SalonModel | null>(null);
  idSelect = '';

  salones = computed(() => {
    let datos = this.salonesResource.value()?.data as SalonModel[] || [];
    return datos;
  });

  salonesFiltrados = computed(() => {
    let salones = this.salones() || [];
    let search = this.searchTerm().toLowerCase();

    if (search) {
      salones = salones.filter(s =>
        (s.nombre && s.nombre.toLowerCase().includes(search)) ||
        (s.direccion && s.direccion.toLowerCase().includes(search)) ||
        (s.telefono && s.telefono.toLowerCase().includes(search))
      );
    }

    const startIndex = (this.currentPage() - 1) * this.itemsPerPage;
    return salones.slice(startIndex, startIndex + this.itemsPerPage);
  });

  totalPages = computed(() => {
    const totalItems = this.salones()?.length || 0;
    return Math.max(1, Math.ceil(totalItems / this.itemsPerPage));
  });

  constructor() {
    effect(() => {
      this.error.set(this.salonesResource.value()?.error);
    });
  }

  //Métodos de búsqueda
  onSearch(event: any) {
    this.searchTerm.set(event.target.value);
    this.currentPage.set(1);
  }

  //Paginación
  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(p => p + 1);
    }
  }

  prevPage() {
    if (this.currentPage() > 1) {
      this.currentPage.update(p => p - 1);
    }
  }

  //Nuevo
  onAdd() {
    this.itemSelect.set(null);
    this.formVisible.set(true);
    this.dialogVisible.set(false);
    this.modal.set(true);
  }

  //Editar
  onEditar(salon: SalonModel) {
    this.itemSelect.set(salon);
    this.formVisible.set(true);
    this.dialogVisible.set(false);
    this.modal.set(true);
  }

  //Eliminar
  onEliminar(id: string) {
    this.idSelect = id;
    this.dialogVisible.set(true);
    this.formVisible.set(false);
    this.modal.set(true);
  }

  confirmacion(confirm: boolean) {
    if (confirm) {
      this.fireDb.delete(this.path, this.idSelect);
    }
    this.onClose();
  }

  onClose() {
    this.modal.set(false);
  }
}
