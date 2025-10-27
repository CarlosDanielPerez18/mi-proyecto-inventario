import { useState, useEffect } from 'react';
import {
  mantenimientoService,
  type Mantenimiento,
} from '../services/mantenimiento.service';

export const useMantenimientos = () => {
  const [mantenimientos, setMantenimientos] = useState<Mantenimiento[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMantenimientos = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      const data = await mantenimientoService.getAll(filters);

      const laptops = data.filter(m => m.equipo.tipoEquipo.nombre === 'Laptop');
      setMantenimientos(laptops);
      return laptops;
    } catch (err) {
      setError('Error cargando mantenimientos');
      console.error(err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMantenimientos();
  }, []);

  return { mantenimientos, loading, error, refetch: fetchMantenimientos };
};
