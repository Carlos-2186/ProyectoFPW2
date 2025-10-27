import { Component, computed, effect, inject, signal } from '@angular/core';
import { FirebaseService, PATHFireBase } from '../../services/firebase.service';
import { AgenteModel } from '../../models/agente.model';
import { FormAgentesComponent } from './form-agentes/form-agentes.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-agentes',
  standalone: true,
  imports: [
    FormAgentesComponent,
    CommonModule
  ],
  templateUrl: './agentes.component.html',
  styleUrl: './agentes.component.css'
})
export class AgentesComponent {
  private fireDb = inject(FirebaseService);
  private path = PATHFireBase.Agentes;

  error = signal<string | undefined>('');
  agentesResource = this.fireDb.createResource(this.path);

  modal = signal<boolean>(false);
  agenteEditando = signal<AgenteModel | null>(null);

  searchTerm = signal<string>('');
  currentPage = signal<number>(1);
  itemsPerPage = 5;

  agentes = computed(() => this.agentesResource.value()?.data as AgenteModel[]);

  agentesFiltrados = computed(() => {
    let data = this.agentes() || [];
    const search = this.searchTerm().toLowerCase();
    if (search) {
      data = data.filter(a =>
        (a.nombre && a.nombre.toLowerCase().includes(search)) ||
        (a.telefono && a.telefono.toLowerCase().includes(search)) ||
        (a.email && a.email.toLowerCase().includes(search))
      );
    }
    const start = (this.currentPage() - 1) * this.itemsPerPage;
    return data.slice(start, start + this.itemsPerPage);
  });

  totalPages = computed(() => Math.max(1, Math.ceil((this.agentes()?.length || 0) / this.itemsPerPage)));

  constructor() {
    effect(() => {
      this.error.set(this.agentesResource.value()?.error);
    });
  }

  onSearch(event: any) {
    this.searchTerm.set(event.target.value);
    this.currentPage.set(1);
  }

  nextPage() {
    if (this.currentPage() < this.totalPages())
      this.currentPage.update(p => p + 1);
  }

  prevPage() {
    if (this.currentPage() > 1)
      this.currentPage.update(p => p - 1);
  }

  onAdd() {
    this.agenteEditando.set(null);
    this.modal.set(true);
  }

  onEdit(agente: AgenteModel) {
    this.agenteEditando.set(agente);
    this.modal.set(true);
  }

  async onDelete(id: string) {
    if (confirm("¿Seguro que deseas eliminar este agente?")) {
      await this.fireDb.delete(this.path, id);
    }
  }

  onClose() {
    this.modal.set(false);
  }
}
