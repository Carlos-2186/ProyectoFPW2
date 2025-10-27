export interface SalonModel {
  id: string;                
  nombre: string;           
  direccion: string;         
  capacidad: number;         
  telefono: string;                    
  precioPorHora: number;     
  descripcion?: string;      
  disponible: boolean;     
}
