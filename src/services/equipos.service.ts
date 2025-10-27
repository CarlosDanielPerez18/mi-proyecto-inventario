import api from './api';

export interface Equipo {
  id: number;
  numeroSerie: string;
  marca: string;
  modelo: string;
  tipoEquipo: { id: number; nombre: string };
  sucursal: { id: number; nombre: string };
  personaAsignada: string | null;
  fechaAsignacion: string | null;
  asignado: boolean;
  responsivaPdfUrl: string | null;
  especificaciones?: any;
  historial?: any[];
  modificaciones?: any[];
  cargador?: any;
  mantenimientos?: any[];
}

export const equiposService = {
  getAll: async (filters?: {
    tipoEquipoId?: number;
    sucursalId?: number;
    asignado?: boolean;
    numeroSerie?: string;
  }) => {
    const { data } = await api.get<Equipo[]>('/equipos', { params: filters });
    return data;
  },

  getById: async (id: number) => {
    const { data } = await api.get<Equipo>(`/equipos/${id}`);
    return data;
  },

  create: async (equipo: Partial<Equipo>) => {
    const { data } = await api.post<Equipo>('/equipos', equipo);
    return data;
  },

  update: async (id: number, equipo: Partial<Equipo>) => {
    const { data } = await api.patch<Equipo>(`/equipos/${id}`, equipo);
    return data;
  },

  delete: async (id: number) => {
    const { data } = await api.delete(`/equipos/${id}`);
    return data;
  },
};
