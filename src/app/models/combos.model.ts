export interface MobiliarioModel {
  id: string; 
  nombre: string;
  tipo: 'Silla' | 'Mesa' | 'Mantelería'; 
  cantidadDisponible: number;
  color?: string;         
  material?: string;       
  estado: 'Disponible' | 'En uso' | 'En mantenimiento'; 
  precioAlquiler?: number;
}
