import { useState, useEffect } from 'react';
import {
  tiposEquipoService,
  type TipoEquipo,
} from '../services/tiposEquipo.service';

export const useTiposEquipo = () => {
  const [tiposEquipo, setTiposEquipo] = useState<TipoEquipo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTiposEquipo = async () => {
      try {
        const data = await tiposEquipoService.getAll();
        setTiposEquipo(data);
      } catch (error) {
        console.error('Error cargando tipos de equipo:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTiposEquipo();
  }, []);

  return { tiposEquipo, loading };
};
