import api from './api';

export interface TipoEquipo {
  id: number;
  nombre: string;
}

export const tiposEquipoService = {
  getAll: async () => {
    const { data } = await api.get<TipoEquipo[]>('/tipos-equipo');
    return data;
  },
};
