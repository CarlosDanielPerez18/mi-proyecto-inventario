import { z } from 'zod';

export const filtroEquiposSchema = z.object({
  serie: z.string(),
  tipo: z.string(),
  sucursal: z.string(),
  asignado: z.enum(['ambas', 'si', 'no']),
});

export type FiltroEquiposFormData = z.infer<typeof filtroEquiposSchema>;

export const createEquipoSchema = z.object({
  numeroSerie: z.string().min(1, 'El número de serie es requerido'),
  marca: z.string().min(1, 'La marca es requerida'),
  modelo: z.string().min(1, 'El modelo es requerido'),
  tipoEquipoId: z.number().min(1, 'Selecciona un tipo de equipo'),
  sucursalId: z.number().min(1, 'Selecciona una sucursal'),
  personaAsignada: z.string().optional(),
  fechaAsignacion: z.string().optional(),
  asignado: z.boolean().default(false),
});

export type CreateEquipoFormData = z.infer<typeof createEquipoSchema>;
