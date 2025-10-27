import { Routes } from '@angular/router';
import { UsuariosComponent } from './core/usuarios/usuarios.component';
import { AgentesComponent } from './core/agentes/agentes.component';
import { SalonesComponent } from './core/salones/salones.component';
import { MoviliarioComponent } from './core/moviliario/moviliario.component';
import { InicioComponent } from './core/inicio/inicio.component';
import { FormUsuariosComponent } from './core/usuarios/form-usuarios/form-usuarios.component';
import { FormAgentesComponent } from './core/agentes/form-agentes/form-agentes.component';
import { FormSalonesComponent } from './core/salones/form-salones/form-salones.component';
import { FormMoviliarioComponent } from './core/moviliario/form-moviliario/form-moviliario.component';
import { FormLoginComponent } from './core/login/form-login/form-login.component';

export const routes: Routes = [
  { path: '', component: InicioComponent }, // página principal
  { path: 'usuarios', component: UsuariosComponent },
  { path: 'agentes', component: AgentesComponent },
  { path: 'salones', component: SalonesComponent }, 
  { path: 'combos', component: MoviliarioComponent },
  // Rutas directas a formularios
  { path: 'form-Usuarios', component: FormUsuariosComponent },
  { path: 'form-Aentes', component: FormAgentesComponent },
  { path: 'Form-salones', component: FormSalonesComponent },
  { path: 'form-Conbos', component: FormMoviliarioComponent },
  { path: 'form-Login', component: FormLoginComponent },
];
