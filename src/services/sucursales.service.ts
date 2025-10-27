import api from './api';

export interface Sucursal {
  id: number;
  nombre: string;
}

export const sucursalesService = {
  getAll: async () => {
    const { data } = await api.get<Sucursal[]>('/sucursales');
    return data;
  },
};
