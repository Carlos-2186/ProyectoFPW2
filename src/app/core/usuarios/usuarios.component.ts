import { Component, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FirebaseService, PATHFireBase } from '../../services/firebase.service';
import { FormUsuariosComponent } from './form-usuarios/form-usuarios.component';
import { UsuarioModel } from '../../models/usuario.model';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormUsuariosComponent],
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.css'
})
export class UsuariosComponent {
  private fireDb = inject(FirebaseService);
  private path = PATHFireBase.Usuarios;

  error = signal<string | undefined>('');
  usuariosResource = this.fireDb.createResource(this.path);

  modal = signal<boolean>(false);
  usuarioSeleccionado = signal<UsuarioModel | null>(null);
  modoEdicion = signal<boolean>(false);

  searchTerm = signal<string>('');
  currentPage = signal<number>(1);
  itemsPerPage = 5;

  usuarios = computed(() => {
    let datos = this.usuariosResource.value()?.data;
    return datos as UsuarioModel[] || [];
  });

  usuariosFiltrados = computed(() => {
    let usuarios = this.usuarios() || [];
    let search = this.searchTerm().toLowerCase();

    if (search) {
      usuarios = usuarios.filter(u =>
        (u.nombre && u.nombre.toLowerCase().includes(search)) ||
        (u.id && u.id.toLowerCase().includes(search)) ||
        (u.email && u.email.toLowerCase().includes(search))
      );
    }

    const startIndex = (this.currentPage() - 1) * this.itemsPerPage;
    return usuarios.slice(startIndex, startIndex + this.itemsPerPage);
  });

  totalPages = computed(() => {
    const totalItems = this.usuarios()?.length || 0;
    return Math.max(1, Math.ceil(totalItems / this.itemsPerPage));
  });

  constructor() {
    effect(() => {
      this.error.set(this.usuariosResource.value()?.error);
    });
  }

  //búsqueda
  onSearch(event: any) {
    this.searchTerm.set(event.target.value);
    this.currentPage.set(1);
  }

  //paginación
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

  //anadir
  onAdd() {
    this.usuarioSeleccionado.set(null);
    this.modoEdicion.set(false);
    this.modal.set(true);
  }
 //editar
  onEditar(usuario: UsuarioModel) {
    this.usuarioSeleccionado.set(usuario);
    this.modoEdicion.set(true);
    this.modal.set(true);
  }

  onClose() {
    this.modal.set(false);
    this.usuarioSeleccionado.set(null);
  }

  // Eliminar con confirmación
  async onEliminar(usuario: UsuarioModel) {
    const confirmar = confirm(`¿Seguro que desea eliminar al usuario "${usuario.nombre}"?`);
    if (confirmar) {
      await this.fireDb.delete(this.path, usuario.id);
      alert('Usuario eliminado correctamente.');
    }
  }
}
