import { useState, useEffect } from 'react';
import {
  sucursalesService,
  type Sucursal,
} from '../services/sucursales.service';

export const useSucursales = () => {
  const [sucursales, setSucursales] = useState<Sucursal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSucursales = async () => {
      try {
        const data = await sucursalesService.getAll();
        setSucursales(data);
      } catch (error) {
        console.error('Error cargando sucursales:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSucursales();
  }, []);

  return { sucursales, loading };
};
