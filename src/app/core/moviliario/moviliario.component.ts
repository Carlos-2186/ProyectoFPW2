import { Component, computed, effect, inject, signal } from '@angular/core';
import { FirebaseService, PATHFireBase } from '../../services/firebase.service';
import { FormMoviliarioComponent } from './form-moviliario/form-moviliario.component';
import { MobiliarioModel } from '../../models/combos.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-moviliario',
  standalone: true,
  imports: [CommonModule, FormMoviliarioComponent],
  templateUrl: './moviliario.component.html',
  styleUrl: './moviliario.component.css'
})
export class MoviliarioComponent {
  private fireDb = inject(FirebaseService);
  private path = PATHFireBase.Mobiliario;

  error = signal<string | undefined>('');
  mobiliarioResource = this.fireDb.createResource(this.path);

  searchTerm = signal<string>('');
  currentPage = signal<number>(1);
  itemsPerPage = 5;


  modal = signal<boolean>(false);
  formVisible = signal<boolean>(false);
  dialogVisible = signal<boolean>(false);
  itemSelect = signal<MobiliarioModel | null>(null);
  idSelect = '';

  mobiliarios = computed(() => {
    let datos = this.mobiliarioResource.value()?.data;
    return datos as MobiliarioModel[];
  });

  mobiliariosFiltrados = computed(() => {
    let lista = this.mobiliarios() || [];
    let search = this.searchTerm().toLowerCase();

    if (search) {
      lista = lista.filter(m =>
        (m.nombre && m.nombre.toLowerCase().includes(search)) ||
        (m.tipo && m.tipo.toLowerCase().includes(search)) ||
        (m.estado && m.estado.toLowerCase().includes(search))
      );
    }

    const startIndex = (this.currentPage() - 1) * this.itemsPerPage;
    return lista.slice(startIndex, startIndex + this.itemsPerPage);
  });

  totalPages = computed(() => {
    const totalItems = this.mobiliarios()?.length || 0;
    return Math.max(1, Math.ceil(totalItems / this.itemsPerPage));
  });

  constructor() {
    effect(() => {
      this.error.set(this.mobiliarioResource.value()?.error);
    });
  }

  //Buscar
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
  onEditar(item: MobiliarioModel) {
    this.itemSelect.set(item);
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
