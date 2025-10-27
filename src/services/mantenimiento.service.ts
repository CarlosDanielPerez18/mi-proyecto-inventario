import api from './api';

export interface Mantenimiento {
  id: number;
  equipoId: number;
  semestre: string;
  realizado: boolean;
  motivo: string | null;
  pdfUrl: string | null;
  fechaRealizado: string | null;
  equipo: {
    numeroSerie: string;
    marca: string;
    modelo: string;
    tipoEquipo: { nombre: string };
    sucursal: { nombre: string };
  };
}

export const mantenimientoService = {
  getAll: async (filters?: {
    equipoId?: number;
    semestre?: string;
    realizado?: boolean;
    sucursalId?: number;
  }) => {
    const { data } = await api.get<Mantenimiento[]>('/mantenimiento', {
      params: filters,
    });
    return data;
  },

  getById: async (id: number) => {
    const { data } = await api.get<Mantenimiento>(`/mantenimiento/${id}`);
    return data;
  },

  updateMotivo: async (id: number, motivo: string) => {
    const { data } = await api.patch(`/mantenimiento/${id}/motivo`, { motivo });
    return data;
  },

  updatePdf: async (id: number, pdfUrl: string) => {
    const { data } = await api.patch(`/mantenimiento/${id}/pdf`, { pdfUrl });
    return data;
  },

  toggleRealizado: async (id: number, realizado: boolean) => {
    const { data } = await api.patch(`/mantenimiento/${id}`, { realizado });
    return data;
  },

  uploadPdf: async (id: number, file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    const { data } = await api.post(
      `/mantenimiento/${id}/upload-pdf`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
    return data;
  },
};
