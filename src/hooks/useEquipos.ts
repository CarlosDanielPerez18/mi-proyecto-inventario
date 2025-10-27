import { useState, useEffect } from 'react';
import { equiposService, type Equipo } from '../services/equipos.service';

export const useEquipos = () => {
  const [equipos, setEquipos] = useState<Equipo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEquipos = async (filters?: any) => {
    try {
      setLoading(true);
      setError(null);
      const data = await equiposService.getAll(filters);
      setEquipos(data);
      return data;
    } catch (err) {
      setError('Error cargando equipos');
      console.error(err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipos();
  }, []);

  return { equipos, loading, error, refetch: fetchEquipos };
};
