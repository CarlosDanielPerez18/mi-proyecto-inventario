import { z } from 'zod';

export const filtroMantenimientoSchema = z.object({
  sucursal: z.string(),
  estado: z.string(),
  semestre: z.string(),
});

export type FiltroMantenimientoFormData = z.infer<
  typeof filtroMantenimientoSchema
>;

export const motivoMantenimientoSchema = z.object({
  motivo: z.string().min(10, 'El motivo debe tener al menos 10 caracteres'),
});

export type MotivoMantenimientoFormData = z.infer<
  typeof motivoMantenimientoSchema
>;
